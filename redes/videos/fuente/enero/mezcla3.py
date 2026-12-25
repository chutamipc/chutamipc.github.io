# Mezcla final: voz al centro, musica de banco que se agacha cuando alguien habla, y efectos del guion.
# Uso: PYTHONPATH=<voz/lib> python3 mezcla3.py html/<nombre>.json audio/<nombre>.wav
import sys, os, json, numpy as np, soundfile as sf
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI); sys.path.insert(0, AQUI)
import audio2 as A
SR = 44100; g = json.load(open(sys.argv[1])); dur = g['dur']; n = int(dur * SR)
PISTAS = json.load(open('musica/pistas.json'))            # {nombre: {archivo, desde, gan}}
def lee(p):
    x, sr = sf.read(p, always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    if sr != SR: m = int(len(x) * SR / sr); x = np.stack([np.interp(np.arange(m) * sr / SR, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    return x[:, :2].astype(np.float64)
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
# ---- voz
voz = np.zeros(n); fr = []
if g.get('voz'):
    v = lee(g['voz']['wav'])[:, 0]; voz[:min(n, len(v))] = v[:n]; voz = A.filtro(voz, 80, None, 2); fr = g['voz']['frases']
    pres = A.filtro(voz, 2500, 9000, 2); voz = voz + 0.28 * pres                                     # un poco de presencia
    k = int(.004 * SR); env = np.sqrt(np.convolve(voz ** 2, np.ones(k) / k, 'same')) + 1e-9; um = .16; comp = np.where(env > um, (um + (env - um) * .4) / env, 1); voz *= comp   # compresion suave
    act = np.zeros(n, bool)
    for a, b in fr: act[int(a * SR):int(b * SR)] = True
    voz *= 10 ** (-17 / 20) / rms(voz[act])
# ---- musica
mus = np.zeros((n, 2))
if g.get('pista'):
    p = PISTAS[g['pista']['nombre']]; m = lee(p['archivo']); i0 = int((g['pista'].get('desde', p.get('desde', 0))) * SR); m = m[i0:]
    while len(m) < n: m = np.concatenate([m, m])
    m = m[:n]; m *= 10 ** ((-20 + p.get('gan', 0) + g['pista'].get('vol', 0)) / 20) / rms(m)            # nivel medio de referencia
    e = np.ones(n) * 10 ** (3.5 / 20)                                                                # sin voz: sube
    for a, b in fr: e[max(0, int((a - .10) * SR)):min(n, int((b + .16) * SR))] = 10 ** (-7.5 / 20)   # con voz: baja
    for a, b in g['pista'].get('sube', []): e[int(a * SR):int(b * SR)] = 10 ** (2 / 20)
    for a, b in g['pista'].get('calla', []): e[int(a * SR):int(b * SR)] = 10 ** (-32 / 20)
    k = int(.13 * SR); e = np.convolve(np.pad(e, (k, k), 'edge'), np.ones(k) / k, 'same')[k:-k]; f = int(.06 * SR); e[:f] *= np.linspace(0, 1, f); f = int(.7 * SR); e[-f:] *= np.linspace(1, 0, f) ** 1.4
    # le hace sitio a la voz: recorta medios de la musica mientras se habla
    med = np.stack([A.filtro(m[:, c], 700, 3800, 1) for c in (0, 1)], 1); h = np.zeros(n)
    for a, b in fr: h[max(0, int((a - .1) * SR)):min(n, int((b + .16) * SR))] = .55
    h = np.convolve(h, np.ones(k) / k, 'same'); mus = (m - med * h[:, None]) * e[:, None]
# ---- efectos
fx = np.zeros(n); faltan = set(); cache = {}
for nom, t0, gan in g.get('sonidos', []):
    if nom not in A.FX: faltan.add(nom); continue
    if nom not in cache: cache[nom] = A.FX[nom][0]()
    A.poner(fx, cache[nom], t0, A.FX[nom][1] * gan)
fx = A.filtro(fx, 40, None, 2) * .62; hm = np.zeros(n)
for a, b in fr: hm[max(0, int((a - .02) * SR)):min(n, int(b * SR))] = 1
k = int(.05 * SR); fx *= 1 - .38 * np.convolve(hm, np.ones(k) / k, 'same')
st = np.stack([voz, voz], 1) + mus + np.stack([fx, np.roll(fx, 90)], 1)
# ---- maestro: limitador suave
pico = .93; a = np.max(np.abs(st), 1); L = int(.004 * SR); m1 = np.array([1.0]); red = np.minimum(1, pico / np.maximum(a, 1e-9))
bl = 256; nb = -(-n // bl); mn = np.array([red[i * bl:(i + 1) * bl].min() for i in range(nb)]); mn = np.minimum(mn, np.minimum(np.roll(mn, 1), np.roll(mn, -1))); gg = np.interp(np.arange(n), np.arange(nb) * bl + bl / 2, np.convolve(np.pad(mn, 3, 'edge'), np.ones(7) / 7, 'same')[3:-3]); st *= np.minimum(gg, 1)[:, None]; st = np.clip(st, -.97, .97)
sf.write(sys.argv[2], st, SR, subtype='PCM_16')
q = np.zeros(n, bool)
for a_, b_ in fr: q[int(a_ * SR):int(b_ * SR)] = True
fondo = mus[:, 0] + fx; print(f"{sys.argv[2]}: {dur:.1f} s | voz {20*np.log10(rms(voz[q])) if q.any() else -99:.1f} dB, fondo mientras habla {20*np.log10(rms(fondo[q])) if q.any() else -99:.1f} dB, fondo sin voz {20*np.log10(rms(fondo[~q])):.1f} dB | musica {g['pista']['nombre'] if g.get('pista') else 'NINGUNA'}" + (f" | SONIDOS SIN DEFINIR {sorted(faltan)}" if faltan else ''))
