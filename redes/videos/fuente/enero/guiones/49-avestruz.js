//== clips
ave = ia:17 desde=0 dur=5 foco=40>46
tapa = coverr-a-girl-working-at-her-office-desk-feeling-tired-2989 desde=2.6 dur=3 foco=56
pana = ia:63 desde=0 dur=6.6 vel=.22
polvo = coverr-old-bible-covered-in-dust-9476 desde=8 dur=3 foco=60
fotoc = ia:329 desde=0 dur=6 modo=cuadro foco=50
foton = ia:329 desde=.6 dur=4 foco=50
//== voz
!vel=1.22 pausa=0.1
@a
El avestruz no esconde la cabeza en la tierra. Eso es mentira.
@b
El que sí la esconde eres tú. | pausa=0.15
@c
Actualización pendiente: mañana.
@d
Disco casi lleno: mañana.
@e
Copia de seguridad, nunca hecha: mañana. | pausa=0.2
@f
Ese mañana ya tiene dos años. | pausa=0.2
@g
[L] Yo te avisé bonito. Después aviso feo. | pausa=0.25
@h
Hoy haz una sola: copia tus fotos. A una memoria, a un disco externo, o a la nube.
@i
Es la única que no se arregla después. | pausa=0.15
@j
De las otras nos encargamos nosotros. Pero escríbenos hoy... no mañana.
//== css
.btn-m{position:absolute;right:130px;z-index:64;background:#1768F8;color:#fff;border:7px solid #fff;border-radius:26px;padding:22px 34px 18px;font:700 44px/1 "Poppins",sans-serif;box-shadow:0 14px 30px rgba(8,14,30,.4)}
.dest{position:absolute;z-index:16;width:270px;text-align:center;font:700 42px/1.1 "Poppins",sans-serif;color:#fff}
.dest i{display:grid;place-items:center;width:190px;height:190px;margin:0 auto 18px;border-radius:44px;background:#fff;border:8px solid #0E1A33}
.dest svg{width:120px;height:120px}
//== guion
montarV({ cola: 1.1 }); pista('gypsy', { desde: 30 });
const A = plano('a', 'ave', 0, M('b'), { velo: .25, zoom: [1.0, 1.12] }); titular(A, 'ta', 'El avestruz|<u>NO esconde la cabeza</u>', 850, 0, null, { tam: 88 }); estampaEn(A, 'mt', 'MITO', 250, 470, 'r', 190); estampa('#mt', P(0, 9)); S('error', P(0, 9), .6);
const B = plano('b', 'tapa', M('b'), M('c'), { corte: 'zoom', zoom: [1.0, 1.25] }); titular(B, 'tb', '<b>TÚ SÍ</b>', 290, P(1, 6) - .05, null, { tam: 180 }); S('golpe', P(1, 6), 1.2); sacudir(P(1, 6), 18, .4);
const C = plano('c', 'pana', M('c'), M('f'), { corte: 'latigo', velo: .45, filtro: 'brightness(.8)' }); [[2, 'Actualización pendiente', 'Reinicia para terminar', 2, '#1768F8'], [3, 'Disco casi lleno', 'Quedan 3 GB en C:', 3, '#FF4D4D'], [4, 'Copia de seguridad', 'Última copia: nunca', 5, '#FF8A00']].forEach(([f, ti, tx, k, col], i) => { const y = 270 + i * 300, t = F(f) - .05, tm = P(f, k); notif('nt' + i, { titulo: ti, texto: tx, color: col, icono: '!' }, t, M('f'), y); $('#peg').insertAdjacentHTML('beforeend', `<div class="btn-m" id="bm${i}" style="top:${y + 176}px">Recordármelo mañana</div>`); gsap.set('#bm' + i, { autoAlpha: 0 }); TL.set('#bm' + i, { autoAlpha: 1 }, t + .3).from('#bm' + i, { y: -60, opacity: 0, duration: .18, immediateRender: false }, t + .3).to('#bm' + i, { scale: .9, background: '#0E1A33', duration: .08, yoyo: true, repeat: 1 }, tm).to('#nt' + i, { opacity: .4, duration: .2 }, tm + .2).set('#bm' + i, { autoAlpha: 0 }, M('f')); S('clic', tm, 1.5); });
const D = plano('f', 'polvo', M('f'), M('g'), { corte: 'seco' }); obj(D, 'telarana', 'tl', -20, 0, 620); rotulo(D, 'rd', '«Mañana»: hace 2 años', 60, 420, P(5, 2), null, { rot: -4, cls: 'am' });
solo('g', M('g'), M('h'), { fondo: 'naranja', ojos: 'normal', boca: 'dientes', frases: [6, 6], w: 880, cejas: 6 }); const fe = P(6, 4); cara('gp', fe, { ojos: 'normal', cejas: 26 }); fuego('gp', fe, M('h')); tiembla('gp', fe, M('h'), 11); sacudir(fe, 16, .8); S('trueno', fe, .9);
const H = esc('h', 'azul'); escena(H, M('h'), M('i')); corte(M('h'), 'zoom', H); fondoRayos(H, M('h'), M('i'), 510, 640, .12); tarjetaV(H, 'ft', 'fotoc', M('h') + .1, M('i'), { x: 250, y: 300, w: 520, h: 520, rot: -4 });
const ic = { usb: '<svg viewBox="0 0 24 24" fill="none" stroke="#1768F8" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="8" width="10" height="13" rx="2"/><path d="M9 8V3h6v5M11 5.2v.6M13 5.2v.6"/></svg>', dd: '<svg viewBox="0 0 24 24" fill="none" stroke="#1768F8" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 14h.01M11 14h6" stroke-linecap="round"/></svg>', nu: '<svg viewBox="0 0 24 24" fill="none" stroke="#1768F8" stroke-width="2.2" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/></svg>' };
[['usb', 'Memoria', 8], ['dd', 'Disco externo', 11], ['nu', 'La nube', 16]].forEach(([k, x, w], i) => { $(H).insertAdjacentHTML('beforeend', `<div class="dest" id="ds${i}" style="left:${60 + i * 300}px;top:900px"><i>${ic[k]}</i>${x}</div>`); const t = P(7, Math.min(w, VOZ.frases[7].palabras.length - 1)) - .06; aparece('#ds' + i, t, { son: 'pop' }); TL.to('#ft', { x: (i - 1) * 60, duration: .2 }, t); });
const I = plano('i', 'foton', M('i'), M('j'), { corte: 'seco', zoom: [1.0, 1.14] }); titular(I, 'ti', 'La única|<u>sin arreglo</u>', 290, M('i') + .1, null, { tam: 104 });
cierre3({ t0: M('j'), titulo: 'Hoy, <span class="hl">no mañana</span>', tam: 146, sub: 'Diagnóstico gratis · Cuenca y remoto' });
subs3({ porFrase: { 6: { cls: 'az' }, 7: { y: 1280 }, 9: { y: 1190 } } });
