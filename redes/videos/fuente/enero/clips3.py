# Baja el metraje de un guion y lo convierte en cuadros listos para el grabador.
# Bloque "//== clips", un clip por linea:
#   clave = <base de Coverr | nombre=url> desde=2.0 dur=2.4 [vel=1] [modo=lleno|medio|cuadro|cine|AxB] [foco=50] [focoy=50] [acerca=1.0] [espejo=1] [rebota=1]
#   desde/dur en segundos (dur = lo que dura en el video final); vel=2 va al doble de rapido, vel=.5 en camara lenta
#   foco/focoy = punto de interes en % para recortar a vertical; acerca = zoom extra; rebota = ida y vuelta si el clip es corto
import sys, os, re, json, subprocess, hashlib, shutil
from concurrent.futures import ThreadPoolExecutor
src = sys.argv[1]; nombre = os.path.splitext(os.path.basename(src))[0]; AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI)
STOCK = os.path.join(AQUI, '..', 'stock', 'src'); os.makedirs(STOCK, exist_ok=True); os.makedirs('html', exist_ok=True)
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
MODOS = {'lleno': (1080, 1920), 'medio': (1080, 960), 'cuadro': (880, 880), 'cine': (1080, 608)}
t = open(src, encoding='utf-8').read(); m = re.search(r"//== clips\n(.*?)(?=\n//== |\Z)", t, re.S)
lineas = [l.strip() for l in (m.group(1).split('\n') if m else []) if l.strip() and not l.strip().startswith('#')]
def baja(base, url):
    f = os.path.join(STOCK, base + '.mp4')
    if os.path.exists(f) and os.path.getsize(f) > 20000: return f
    r = subprocess.run(['curl', '-sS', '-L', '-m', '120', '-A', UA, '-e', 'https://coverr.co/', '-o', f + '.tmp', '-w', '%{http_code} %{content_type}', url], capture_output=True, text=True)
    if not r.stdout.startswith('200 video') and not r.stdout.startswith('200 application'): sys.exit(f'No se pudo bajar {base}: {r.stdout} {r.stderr}')
    os.replace(f + '.tmp', f); return f
def info(f):
    o = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,duration,r_frame_rate:format=duration', '-of', 'json', f], capture_output=True, text=True).stdout)
    s = o['streams'][0]; return s['width'], s['height'], float(s.get('duration') or o['format']['duration'])
def uno(l):
    clave, resto = [x.strip() for x in l.split('=', 1)]; ps = resto.split(); base = ps[0]; op = dict(re.findall(r'(\w+)=(\S+)', ' '.join(ps[1:])))
    if base.startswith('ia:'): base = json.load(open(os.path.join(AQUI, '..', 'stock', 'ia.json')))[int(base[3:])]
    if 'premium' in base: sys.exit(f'{clave}: los clips premium no estan permitidos')
    if op.get('url') == 'local': op.pop('url'); f = os.path.join(STOCK, base + '.mp4'); url = 'local'
    url = op.pop('url', None) or f'https://cdn.coverr.co/videos/{base}/1080p.mp4'; f = baja(base, url); W, H, D = info(f)
    w, h = MODOS.get(op.get('modo', 'lleno')) or tuple(int(x) for x in op['modo'].split('x')); vel = float(op.get('vel', 1)); de = float(op.get('desde', 0)); dur = float(op.get('dur', 5)); ac = float(op.get('acerca', 1))
    par = lambda k: [float(x) / 100 for x in (op.get(k, '50') + '>' + op.get(k, '50')).split('>')[:2]]          # foco=20>60 sigue el movimiento
    (fx0, fx1), (fy0, fy1) = par('foco'), par('focoy'); hay = max(0.1, D - de - 0.05); toma = min(dur * vel, hay)
    esc = max(w / W, h / H) * ac; sw, sh = int(-(-W * esc // 2) * 2), int(-(-H * esc // 2) * 2)
    vf = [f'setpts=(PTS-STARTPTS)/{vel}', 'fps=30', f'scale={sw}:{sh}:flags=lanczos', f'crop={w}:{h}:(iw-{w})*({fx0}+({fx1 - fx0})*min(t/{dur}\\,1)):(ih-{h})*({fy0}+({fy1 - fy0})*min(t/{dur}\\,1))']
    if op.get('espejo') == '1': vf.append('hflip')
    if op.get('reves') == '1': vf.append('reverse')
    if op.get('nitidez'): vf.append(f"unsharp=13:13:{op['nitidez']}")
    elif esc > 1.2: vf.append('unsharp=5:5:0.6:3:3:0')
    ident = hashlib.sha1((base + url + json.dumps(op, sort_keys=True) + 'v3').encode()).hexdigest()[:10]; d = f'clips/{ident}'
    if not os.path.exists(d + '/ok'):
        shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
        r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(de), '-t', f'{toma + .1:.3f}', '-i', f, '-an', '-vf', ','.join(vf), '-frames:v', str(int(round(dur * 30)) + 2), '-q:v', '3', d + '/%04d.jpg'], capture_output=True, text=True)
        if r.returncode: sys.exit(f'{clave}: ffmpeg {r.stderr[-300:]}')
        n = len([x for x in os.listdir(d) if x.endswith('.jpg')]); quiere = int(round(dur * 30))
        if op.get('rebota') == '1' and n < quiere:
            for k in range(n + 1, quiere + 1): p = (k - 1) % (2 * n - 2); i = p + 1 if p < n else 2 * n - 1 - p; os.link(f'{d}/{i:04d}.jpg', f'{d}/{k:04d}.jpg')
        open(d + '/ok', 'w').write('1')
    n = len([x for x in os.listdir(d) if x.endswith('.jpg')]); aviso = f'  AVISO {clave}: el original dura {D:.1f} s; desde {de} solo alcanza {n / 30:.1f} s de {dur} s' if n < dur * 30 - 3 else ''
    return clave, {'n': n, 'w': w, 'h': h, 'dir': ident, 'base': base, 'orig': [W, H, round(D, 1)]}, aviso
with ThreadPoolExecutor(3) as ex: res = list(ex.map(uno, lineas))
out = {k: v for k, v, _ in res}; json.dump(out, open(f'html/{nombre}-clips.json', 'w'))
print(f'clips: {len(out)}'); [print(a) for _, _, a in res if a]
