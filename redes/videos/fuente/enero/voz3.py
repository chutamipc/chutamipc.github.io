# Narracion con varias voces (Supertonic 3) y tiempos por palabra medidos con Whisper.
# Uso: PYTHONPATH=<voz/lib> python3 voz3.py guiones/<nombre>.js   ->  audio/<nombre>-voz.wav  y  html/<nombre>-voz.json
#
# Bloque "//== voz" del guion, una frase por linea:
#   !vel=1.18 pausa=0.10 inicio=0.05        opciones generales (opcional)
#   @marca                                  nombra el inicio de la frase siguiente (se usa como M('marca'))
#   Texto en pantalla                       lo dice el narrador
#   [L] Texto                               lo dice la laptop (voz aguda de caricatura)
#   [H] Texto                               lo dice un hombre        [G] otro hombre, voz grave
#   Texto en pantalla || como se pronuncia  cuando la pantalla y la voz difieren (siglas, numeros, marcas)
#   ... | pausa=0.4 | vel=1.1 | tono=-1     ajustes de esa frase (pausa DESPUES de la frase, en segundos)
import sys, os, re, json, hashlib, unicodedata, warnings
warnings.filterwarnings('ignore')
import numpy as np, soundfile as sf

VOCES = {'N': ('F1', 0.0), 'L': ('M3', 5.0), 'H': ('M5', 0.0), 'G': ('M4', -1.5), 'A': ('F4', 0.5)}   # voz, semitonos
SR = 44100
VERSION = 'v4'
tts = wm = None; estilos = {}
def carga():
    global tts, wm
    if tts is None:
        from supertonic import TTS
        from faster_whisper import WhisperModel
        tts = TTS(); wm = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
def tono(x, st):                                     # cambia el tono sin cambiar la duracion (la voz se pide mas lenta y se acelera)
    if abs(st) < 0.05: return x
    r = 2 ** (st / 12); n = int(len(x) / r); return np.interp(np.arange(n) * r, np.arange(len(x)), x)
def recorta(x, umbral=0.012, margen=0.035):
    idx = np.where(np.abs(x) > umbral * max(1e-6, np.max(np.abs(x))))[0]
    a, b = max(0, idx[0] - int(margen * SR)), min(len(x), idx[-1] + int((margen + 0.03) * SR)); return x[a:b]
norm = lambda s: re.sub(r'[^a-z0-9ñ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('ñ', '\x01')) if unicodedata.category(c) != 'Mn').replace('\x01', 'ñ'))

def alinea(x, dice):
    """tiempos (ini, fin) de cada palabra de 'dice' dentro de x, usando el reconocimiento con marcas por palabra"""
    y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype(np.float32); dur = len(x) / SR
    seg, _ = wm.transcribe(y, language='es', beam_size=1, word_timestamps=True, initial_prompt=dice, condition_on_previous_text=False)
    rec = [(norm(w.word), w.start, w.end) for s in seg for w in s.words if norm(w.word)]
    pal = [norm(w) for w in dice.split()]; n, k = len(pal), len(rec)
    # alineacion por programacion dinamica (coste por letras distintas)
    def dist(a, b):
        if a == b: return 0
        d = list(range(len(b) + 1))
        for i, ca in enumerate(a, 1):
            p = d[:]; d[0] = i
            for j, cb in enumerate(b, 1): d[j] = min(p[j] + 1, d[j - 1] + 1, p[j - 1] + (ca != cb))
        return d[-1] / max(len(a), len(b), 1)
    C = np.full((n + 1, k + 1), 1e9); C[0] = np.arange(k + 1) * .8; C[:, 0] = np.arange(n + 1) * .8; B = {}
    for i in range(1, n + 1):
        for j in range(1, k + 1):
            op = [(C[i - 1, j - 1] + dist(pal[i - 1], rec[j - 1][0]), 'm'), (C[i - 1, j] + .8, 'a'), (C[i, j - 1] + .8, 'b')]; C[i, j], B[i, j] = min(op)
    par = {}; i, j = n, k
    while i and j:
        o = B[i, j]
        if o == 'm': par[i - 1] = j - 1; i -= 1; j -= 1
        elif o == 'a': i -= 1
        else: j -= 1
    T = [None] * n; malas = 0
    for a, b in par.items():
        T[a] = [rec[b][1], rec[b][2]]; malas += dist(pal[a], rec[b][0]) > .34
    # huecos: se reparten entre los vecinos segun el largo de la palabra
    a = 0
    while a < n:
        if T[a] is None:
            b = a
            while b < n and T[b] is None: b += 1
            ini = T[a - 1][1] if a else 0.0; fin = T[b][0] if b < n else dur; pes = [len(p) + 1 for p in pal[a:b]]; ac = ini
            for q in range(a, b): d = max(.05, (fin - ini)) * pes[q - a] / sum(pes); T[q] = [ac, ac + d]; ac += d
            a = b
        else: a += 1
    for q in range(n): T[q][0] = min(max(T[q][0], T[q - 1][0] + .02 if q else 0), dur); T[q][1] = min(max(T[q][1], T[q][0] + .06), dur)
    return T, malas + sum(1 for q in range(n) if q not in par), ' '.join(r[0] for r in rec)


def hace(src):
    nombre = os.path.splitext(os.path.basename(src))[0]
    t = open(src, encoding='utf-8').read()
    m = re.search(r"//== voz\n(.*?)(?=\n//== |\Z)", t, re.S)
    if not m: print('sin bloque voz'); return
    bloque = m.group(1)
    sal_json, sal_wav = f'html/{nombre}-voz.json', f'audio/{nombre}-voz.wav'
    huella = hashlib.sha1((bloque + VERSION).encode()).hexdigest()
    if os.path.exists(sal_json) and os.path.exists(sal_wav) and json.load(open(sal_json)).get('huella') == huella:
        print('voz sin cambios'); return

    gen = {'vel': 1.18, 'pausa': 0.10, 'inicio': 0.05}
    frases, marca = [], None
    for linea in bloque.split('\n'):
        linea = linea.strip()
        if not linea or linea.startswith('#'): continue
        if linea.startswith('!'):
            for k, v in re.findall(r'(\w+)=(\S+)', linea): gen[k] = float(v)
            continue
        if linea.startswith('@'): marca = linea[1:].strip(); continue
        quien = 'N'; q = re.match(r'\[(\w)\]\s*', linea)
        if q: quien = q.group(1); linea = linea[q.end():]
        partes = [p.strip() for p in linea.split(' | ')]
        op = dict(re.findall(r'(\w+)=(\S+)', ' '.join(partes[1:])))
        most, _, hab = partes[0].partition('||')
        frases.append({'texto': most.strip(), 'dice': (hab or most).strip(), 'quien': quien, 'marca': marca, 'pausa': float(op.get('pausa', gen['pausa'])), 'vel': float(op.get('vel', gen['vel'])), 'tono': float(op.get('tono', 0))})
        marca = None

    carga()
    cur, pistas, marcas, avisos, regrabadas = gen['inicio'], [], {}, [], 0
    for f in frases:
        v, st = VOCES.get(f['quien'], VOCES['N']); st += f['tono']
        if v not in estilos: estilos[v] = tts.get_voice_style(voice_name=v)
        r = 2 ** (st / 12); mejor = None; quieto = 0; letras = len(norm(f['dice'].replace(' ', '')))
        for intento in range(7):                          # se regraba hasta que se oiga completa: sin palabras perdidas ni frase tragada
            x, _ = tts.synthesize(f['dice'], voice_style=estilos[v], lang='es', speed=max(.7, min(2.0, (f['vel'] - .05 * (intento > 3)) / r)), total_steps=12 + 2 * (intento % 3))
            x = recorta(tono(np.squeeze(x).astype(np.float64), st)); x *= 0.115 / (np.sqrt(np.mean(x ** 2)) + 1e-9)
            fa = int(.005 * SR); x[:fa] *= np.linspace(0, 1, fa); x[-fa:] *= np.linspace(1, 0, fa); d = len(x) / SR
            T, mal, oido = alinea(x, f['dice']); ritmo = letras / d; cortas = sum(1 for (a, b), w in zip(T, f['dice'].split()) if len(norm(w)) >= 5 and b - a < .11)
            nota = 3 * mal + 2 * cortas + max(0, ritmo - 17.5 * f['vel'] / 1.24)
            if mejor is None or nota < mejor[0] - .3: mejor = (nota, x, d, T, mal, oido, ritmo); quieto = 0
            else: quieto += 1
            if nota < .6 or quieto >= 3: break
        nota, x, d, T, mal, oido, ritmo = mejor; regrabadas += intento > 0
        if nota >= 2.5: avisos.append(f"«{f['dice']}» se oyo «{oido}» ({ritmo:.0f} letras/s)")
        pal, dic = f['texto'].split(), f['dice'].split()
        if len(pal) != len(dic):                          # pantalla y voz con distinto numero de palabras: se reparte proporcional
            pes = np.cumsum([0] + [len(norm(w)) + 1 for w in pal]); pes = pes / pes[-1]; T = [[pes[i] * d, pes[i + 1] * d] for i in range(len(pal))]
        f.update(t0=round(cur, 3), t1=round(cur + d, 3), palabras=[[w, round(cur + a, 3), round(cur + b, 3)] for w, (a, b) in zip(pal, T)])
        if f['marca']: marcas[f['marca']] = f['t0']
        pistas.append((x, cur)); cur += d + f['pausa']
    dur = cur + 0.05
    buf = np.zeros(int(dur * SR) + SR)
    for x, t0 in pistas: i = int(t0 * SR); buf[i:i + len(x)] += x
    buf = buf[:int(dur * SR)]; buf /= max(1.0, np.max(np.abs(buf)) / 0.98)
    os.makedirs('audio', exist_ok=True); os.makedirs('html', exist_ok=True)
    sf.write(sal_wav, buf, SR, subtype='PCM_16')
    json.dump({'huella': huella, 'dur': round(dur, 3), 'wav': sal_wav, 'marcas': marcas, 'frases': [{k: f[k] for k in ('t0', 't1', 'texto', 'quien', 'marca', 'palabras')} for f in frases]}, open(sal_json, 'w'), ensure_ascii=False)
    pps = sum(len(f['dice'].split()) for f in frases) / dur
    print(f'voz: {len(frases)} frases, {dur:.1f} s, {pps:.1f} palabras/s, {regrabadas} regrabadas')
    for a in avisos: print('  REVISAR pronunciacion:', a)

for s in sys.argv[1:]:
    print(os.path.basename(s), end=': '); hace(s); sys.stdout.flush()
