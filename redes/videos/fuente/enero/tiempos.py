# Revisa (y con "arregla" corrige) los tiempos por palabra de cada narracion: busca palabras amontonadas o estiradas
# y reparte esa frase segun las partes con voz y los silencios del audio.   python3 tiempos.py [arregla] 33 34 ...
import sys, json, glob, re, os
import numpy as np, soundfile as sf
arregla = 'arregla' in sys.argv; ns = [a for a in sys.argv[1:] if a.isdigit()] or [str(i) for i in range(33, 53)]
letras = lambda w: max(1, len(re.sub(r'[^\wáéíóúñü]', '', w)))
def raras(ps):
    r = []
    for i, (w, a, b) in enumerate(ps):
        d = b - a; L = letras(w)
        if d > .75 and d / L > .17: r.append(f'{w} dura {d:.2f}')
        if i + 2 < len(ps) and ps[i + 2][2] - a < .045 * sum(letras(x[0]) for x in ps[i:i + 3]) and ps[i + 2][2] - a < .3: r.append(f'{w}.. amontonadas ({ps[i + 2][2] - a:.2f} s para 3)')
        if i and a < ps[i - 1][1] - 1e-6: r.append(f'{w} va antes que la anterior')
    return r
def reparte(x, sr, f):
    t0, t1 = f['t0'], f['t1']; y = np.abs(x[int(t0 * sr):int(t1 * sr)]); h = int(.01 * sr); n = len(y) // h; e = np.sqrt((y[:n * h].reshape(n, h) ** 2).mean(1)); e = np.convolve(e, np.ones(3) / 3, 'same'); voz = e > .06 * np.percentile(e, 95)
    tr = []; i = 0
    while i < n:
        if voz[i]:
            j = i
            while j < n and (voz[j] or voz[j:j + 14].any()): j += 1
            if j - i > 5: tr.append([t0 + i * .01, t0 + j * .01])
            i = j
        else: i += 1
    ws = [p[0] for p in f['palabras']]; cl = []; c = []
    for k, w in enumerate(ws):
        c.append(k)
        if re.search(r'[.,;:!?…]$', w): cl.append(c); c = []
    if c: cl.append(c)
    while len(tr) > len(cl):                                                      # une los tramos separados por el silencio mas corto
        g = min(range(len(tr) - 1), key=lambda q: tr[q + 1][0] - tr[q][1]); tr[g] = [tr[g][0], tr[g + 1][1]]; del tr[g + 1]
    peso = [sum(letras(ws[k]) + 1 for k in q) for q in cl]; tot = sum(b - a for a, b in tr); ps = sum(peso); S, C = len(tr), len(cl)
    INF = 1e9; D = [[INF] * (C + 1) for _ in range(S + 1)]; D[0][0] = 0; V = {}
    for s in range(1, S + 1):
        for c2 in range(s, C + 1):
            for c1 in range(s - 1, c2):
                k = D[s - 1][c1] + (sum(peso[c1:c2]) / ps * tot - (tr[s - 1][1] - tr[s - 1][0])) ** 2
                if k < D[s][c2]: D[s][c2] = k; V[s, c2] = c1
    c2 = C; corte = []
    for s in range(S, 0, -1): c1 = V[s, c2]; corte.append((s - 1, c1, c2)); c2 = c1
    out = [None] * len(ws)
    for s, c1, c2 in corte:
        ks = [k for q in cl[c1:c2] for k in q]; P = sum(letras(ws[k]) + 1 for k in ks); t = tr[s][0]
        for k in ks: d = (tr[s][1] - tr[s][0]) * (letras(ws[k]) + 1) / P; out[k] = [ws[k], round(t, 3), round(t + d, 3)]; t += d
    return out, tr
malos = 0
for n in ns:
    for p in glob.glob(f'html/{n}-*-voz.json'):
        v = json.load(open(p)); slug = os.path.basename(p)[:-9]; w = f'audio/{slug}-voz.wav'; x = None; cambio = False
        for i, f in enumerate(v['frases']):
            r = raras(f['palabras'])
            if not r: continue
            malos += 1; print(f'{slug} frase {i} «{f["texto"][:46]}»: ' + '; '.join(r[:3]))
            if arregla:
                if x is None: x, sr = sf.read(w); x = x.mean(1) if x.ndim > 1 else x
                q, tr = reparte(x, sr, f); f['palabras'] = q; cambio = True; print('     ->', ' '.join(f'{a}@{b:.2f}' for a, b, _ in q), '| tramos', [[round(a, 2), round(b, 2)] for a, b in tr])
        if cambio: json.dump(v, open(p, 'w'), ensure_ascii=False)
print('frases con tiempos raros:', malos)
