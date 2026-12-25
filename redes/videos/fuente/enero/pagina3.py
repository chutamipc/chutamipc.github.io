# Arma el HTML de un video de enero: voz (voz3.py), metraje (clips3.py) y guion. Uso: python3 pagina3.py guiones/<nombre>.js
import sys, os, re, json, subprocess
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI); src = sys.argv[1]; nombre = os.path.splitext(os.path.basename(src))[0]
t = open(src, encoding='utf-8').read(); partes = dict(re.findall(r"//== (\w+)\n(.*?)(?=\n//== |\Z)", t, re.S)); amb = dict(os.environ, PYTHONPATH=os.path.join(AQUI, '..', 'voz', 'lib'))
def corre(py):
    r = subprocess.run([sys.executable, py, src], env=amb, capture_output=True, text=True)
    if r.returncode: sys.exit(f'{py} fallo:\n{r.stdout[-1500:]}\n{r.stderr[-2500:]}')
    print(r.stdout.strip())
if 'voz' in partes: corre('voz3.py')
corre('clips3.py'); js = 'const VOZ = null;'
if 'voz' in partes:
    v = json.load(open(f'html/{nombre}-voz.json')); v.pop('huella', None)
    js = 'const VOZ = ' + json.dumps(v, ensure_ascii=False) + '; window.__voz = { wav: VOZ.wav, frases: VOZ.frases.map(f => [f.t0, f.t1]) };'
js += ' const CLIPS = ' + json.dumps(json.load(open(f'html/{nombre}-clips.json'))) + ';'
libs = ['gsap.min.js', 'MotionPathPlugin.min.js', 'CustomEase.min.js', 'CustomWiggle.min.js', 'CustomBounce.min.js', 'EasePack.min.js', 'DrawSVGPlugin.min.js']
doc = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>{nombre}</title>
<link rel="stylesheet" href="../fuentes/fuentes.css"><link rel="stylesheet" href="../base.css"><link rel="stylesheet" href="../extra.css"><link rel="stylesheet" href="../v5.css">
<style>{partes.get("css", "")}</style></head><body><div id="esc"><div id="cam"><div id="zoom">
{partes.get("html", "")}
</div></div></div>
{"".join(f'<script src="../lib/{l}"></script>' for l in libs)}
<script>{js}</script>
{"".join(f'<script src="../{m}.js"></script>' for m in ("motor", "motor2", "motor3", "motor4", "motor5"))}
<script>
function guion() {{
{partes.get("guion", "")}
  const cuenta = {{}}; document.querySelectorAll('#esc [id]').forEach(e => {{ cuenta[e.id] = (cuenta[e.id] || 0) + 1; }}); const rep = Object.keys(cuenta).filter(k => cuenta[k] > 1); if (rep.length) console.warn('IDs repetidos: ' + rep.join(', '));
}}
const FU = ['800 20px "Baloo 2"', '700 20px "Baloo 2"', '600 20px "Baloo 2"', '400 20px Poppins', '500 20px Poppins', '600 20px Poppins', '700 20px Poppins', '800 20px Poppins', 'italic 600 20px Poppins'];
Promise.all(FU.map(f => document.fonts.load(f))).then(() => Promise.all([...document.images].map(i => i.src ? i.decode().catch(() => 0) : 0))).then(() => {{ guion(); return Promise.all([...document.images].map(i => i.src ? i.decode().catch(() => 0) : 0)); }}).then(() => window.__seek(0)).then(() => {{ window.__listo = true; }}).catch(e => {{ window.__error = String(e && e.stack || e); }});
</script></body></html>'''
open(f'html/{nombre}.html', 'w', encoding='utf-8').write(doc)
