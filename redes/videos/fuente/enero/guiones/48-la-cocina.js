//== clips
chef = ia:70 desde=.2 dur=3.7 vel=.6
cocina = ia:70 desde=6.3 dur=3 vel=.42
corta = ia:70 desde=2.6 dur=2 vel=.7
frie = ia:70 desde=3.85 dur=2.1 vel=.5
llama = ia:70 desde=5.1 dur=1.8 vel=.7
mesa = coverr-gathering-kitchen-utensils-8998 desde=5.4 dur=5 foco=50
bodega = coverr-store-attendant-in-clothing-warehouse-463 desde=6 dur=6 foco=60
//== voz
!vel=1.22 pausa=0.08
@a
Tu laptop no es lenta. Es una cocina con un solo cocinero... y cuarenta pedidos. | pausa=0.15
@b
El cocinero es el procesador. Corta, fríe, corre.
@c
La mesa es la memoria RAM. Lo que entra en la mesa, sale rapidito. || La mesa es la memoria ram. Lo que entra en la mesa, sale rapidito.
@d
Y la bodega es el disco. Ahí entra todo, hasta lo que ya se venció.
@e
Cuando la mesa se llena, el cocinero corre a la bodega por cada cebolla.
@f
Por eso abres una pestaña más... y se congela. | pausa=0.35
@g
[L] ¡Ya sale, ya sale! Uy... se quemó. | pausa=0.2
@h
La solución no siempre es otra cocina. A veces es cancelar los pedidos que nadie hizo: esos programas que se abren solos.
@i
Te los revisamos gratis.
//== css
.ped{position:absolute;z-index:30;width:300px;background:#fff;color:#0E1A33;border-radius:10px 10px 0 0;padding:26px 20px 30px;text-align:center;font:800 56px/1 "Baloo 2",sans-serif;box-shadow:0 14px 30px rgba(8,14,30,.45);border-bottom:10px dashed #FF8A00}
.ped small{display:block;font:600 34px/1.2 "Poppins",sans-serif;color:#5B6B8C;margin-top:8px}
.tic{position:absolute;left:80px;right:140px;z-index:14;background:#fff;color:#0E1A33;border:8px solid #0E1A33;border-radius:30px;padding:34px 40px 26px;font:700 52px/1.15 "Poppins",sans-serif}
.tic b{font:800 64px/1 "Baloo 2",sans-serif;color:#FF8A00;display:block}
//== guion
montarV({ cola: 1.0 }); pista('playa', { desde: 0 });
const a1 = P(0, 5) - .05, A = plano('a', 'chef', 0, Math.min(3.6, M('b')), { velo: .25, zoom: [1.0, 1.1] }), A2 = plano('a2', 'llama', Math.min(3.6, M('b') - .02), M('b'), { corte: 'seco' });
titular('#peg', 'ta', 'Tu laptop es|<b>una cocina</b>', 280, 0, P(0, 9) - .02, { tam: 118 }); titular('#peg', 'ta2', '1 cocinero|<u>40 pedidos</u>', 280, P(0, 9), M('b'), { tam: 118 });
for (let i = 0; i < 9; i++) { const t = P(0, 13) - .5 + i * .12; $('#peg').insertAdjacentHTML('beforeend', `<div class="ped" id="pd${i}" style="left:${30 + (i % 3) * 300 + (i > 5 ? 40 : 0)}px;top:${620 + Math.floor(i / 3) * 176}px">Pedido<small>n.º ${32 + i}</small></div>`); const q = '#pd' + i; gsap.set(q, { autoAlpha: 0, rotation: R(-8, 8) }); TL.set(q, { autoAlpha: 1 }, t).from(q, { y: -600, duration: .22, ease: 'power3.in', immediateRender: false }, t).set(q, { autoAlpha: 0 }, M('b')); S('timbre', t + .1, .35); S('pop', t + .1, .7); }
const b1 = P(1, 5) - .04, b2 = P(1, 6) - .04, b3 = P(1, 7) - .04;
const B0 = plano('b0', 'cocina', M('b'), b1, { corte: 'latigo' }); [['corta', b1, b2], ['frie', b2, b3], ['llama', b3, M('c')]].forEach(([k, x, y], i) => { plano('b' + (i + 1), k, x, y, { corte: 'seco', zoom: [1.05, 1.2] }); S('golpe', x, .8); }); titular('#peg', 'tb', 'Cocinero =|<b>procesador</b>', 830, M('b') + .05, M('c'), { tam: 104 });
const C = plano('c', 'mesa', M('c'), M('d'), { corte: 'latigo' }); titular(C, 'tc', 'Mesa =|<b>memoria RAM</b>', 280, M('c') + .05, null, { tam: 104 });
const D = plano('d', 'bodega', M('d'), M('e'), { corte: 'latigo' }); titular(D, 'td', 'Bodega =|<b>disco</b>', 280, M('d') + .05, null, { tam: 104 }); rotulo(D, 'rd', 'Vencido en 2019', 260, 640, P(3, 11), null, { rot: -6, cls: 'r' });
const e0 = M('e'), e1 = M('f'), n = 6, paso = (e1 - e0) / n; for (let i = 0; i < n; i++) { plano('e' + i, i % 2 ? 'bodega' : 'corta', e0 + i * paso, e0 + (i + 1) * paso, { corte: 'latigo', zoom: [1.05, 1.15], off: i % 2 ? 40 + i * 12 : 0 }); } titular('#peg', 'te', 'De la mesa|<u>a la bodega</u>', 280, e0 + .05, e1, { tam: 100 }); [1, 3, 5].forEach((k, i) => { const q = etiqueta('#peg', 'cb' + i, 'Cebolla ' + (i + 1), 330, 680, 'gr n', -4 + i * 4), t = e0 + k * paso; gsap.set(q, { autoAlpha: 0 }); TL.set(q, { autoAlpha: 1 }, t).set(q, { autoAlpha: 0 }, t + paso); });
const fz = P(5, 6), G = plano('f', 'frie', M('f'), fz, { corte: 'zoom' }), G2 = plano('f2', 'corta', fz, M('g'), { corte: 'falla', filtro: 'grayscale(.7) hue-rotate(170deg) brightness(.85)', zoom: [1.1, 1.1], congela: 1 }); ruedita(G2, 'rf', 510, 740, 280, fz, M('g')); titular(G2, 'tf', '<u>NO RESPONDE</u>', 330, fz + .05, null, { tam: 116 }); S('error', fz, 1.2);
solo('g', M('g'), M('h'), { fondo: 'naranja', ojos: 'normal', boca: 'dientes', frases: [6, 6], w: 880, tiembla: 5 }); fuego('gp', P(6, 4), M('h')); cara('gp', P(6, 4), { ojos: 'x', cejas: -14 }); S('trueno', P(6, 4), .7);
const H = esc('h', 'azul'); escena(H, M('h'), M('i')); corte(M('h'), 'latigo', H); fondoRayos(H, M('h'), M('i'), 510, 800, .1); titular(H, 'th', 'Cancela lo que|<b>nadie pidió</b>', 270, P(7, 8), null, { tam: 92 });
[['Pedido 12', 'Un juego viejo'], ['Pedido 19', 'Una barra rara'], ['Pedido 26', 'Impresora vieja']].forEach(([a, b], i) => { $(H).insertAdjacentHTML('beforeend', `<div class="tic" id="tk${i}" style="top:${560 + i * 220}px"><b>${a}</b>${b}</div>`); aparece('#tk' + i, M('h') + .1 + i * .28, { son: 'pop' }); estampaEn(H, 'cn' + i, 'CANCELADO', 545, 590 + i * 220, 'r', 62); estampa('#cn' + i, P(7, 14) + i * .42); S('error', P(7, 14) + i * .42, .5); });
cierre3({ t0: M('i') - .05, titulo: '¿Quién hizo <span class="hl">esos pedidos?</span>', tam: 128, sub: 'Diagnóstico gratis · Cuenca y remoto' });
subs3({ porFrase: { 6: { cls: 'az' }, 7: { y: 1290 }, 8: { y: 1190 } } });
