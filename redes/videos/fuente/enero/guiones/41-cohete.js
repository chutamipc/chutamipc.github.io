//== clips
desp = ia:89 desde=.3 dur=3.4 foco=52
desp2 = nasa-despegue desde=37.6 dur=6 foco=47 focoy=100 acerca=1.7 vel=.8
alto = nasa-tierra-700 desde=0 dur=6 modo=medio acerca=1.25
orbita = nasa-tierra-60 desde=0 dur=7 modo=medio foco=50 focoy=55 acerca=1.25
//== voz
!vel=1.22 pausa=0.08
@a
En nueve minutos, un cohete ya está en órbita. | pausa=0.12
@b
Y tu laptop... sigue abriendo Word. | pausa=0.2
@c
[H] Minuto tres: el cohete ya soltó su primera parte.
@d
[L] Un ratito... ya casi...
@e
[H] Minuto nueve: ya le está dando la vuelta al planeta.
@f
[L] Word no responde. | pausa=0.3
@g
¿Sabes por qué el cohete llega? Porque en el camino va soltando peso.
@h
Tu laptop carga con todo, desde el primer día.
@i
Quítale peso. Chuta Express: diez dólares, por remoto, sin formatear. | pausa=0.15
@j
[L] ¡Ya abrió Word! Ah, no.
//== css
.crono{position:absolute;left:390px;top:600px;z-index:31;background:#0E1A33;border:8px solid #fff;border-radius:30px;color:#fff;padding:20px 34px 12px;font:800 92px/1 "Baloo 2",sans-serif}
.minuto{position:absolute;left:54px;top:270px;z-index:31;background:#FF8A00;color:#0E1A33;border:7px solid #fff;border-radius:26px;padding:16px 30px 8px;font:800 78px/1 "Baloo 2",sans-serif}
.pro{position:absolute;left:470px;right:130px;top:1290px;z-index:20}
.pro b{display:block;font:800 60px/1.1 "Baloo 2",sans-serif;color:#fff;margin-bottom:16px}
.pro div{height:56px;border-radius:28px;background:rgba(255,255,255,.28);overflow:hidden;border:6px solid #fff}
.pro i{display:block;height:100%;width:2%;background:#FF8A00}
.coh{position:absolute;z-index:18;width:150px}
.vw{position:absolute;left:120px;right:180px;top:560px;z-index:18;background:#fff;border:8px solid #0E1A33;border-radius:32px;padding:54px 40px 44px;text-align:center;color:#0E1A33;font:700 60px/1.2 "Poppins",sans-serif;box-shadow:0 24px 54px rgba(8,14,30,.45)}
.vw i{display:block;height:44px;border-radius:22px;background:#DCE6FB;margin-top:34px;overflow:hidden}
.vw i u{display:block;height:100%;background:#1768F8}
//== guion
montarV({ cola: 1.2 }); pista('persecucion', { desde: 8 });
const A = plano('a', 'desp', 0, M('b'), { velo: .25, zoom: [1.0, 1.1] }); titular(A, 'ta', 'En 9 minutos,|<b>al espacio</b>', 280, 0, null, { tam: 118 });
$(A).insertAdjacentHTML('beforeend', '<div class="crono" id="cr">0:00</div>'); for (let i = 1; i <= 18; i++) { const s = i * 30; TL.set('#cr', { textContent: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }, .15 + i * .1); } S('cohete', 0, 1.3); S('campana', 2.0, .8); sacudir(.1, 10, 1.6);
const B = solo('b', M('b'), M('c'), { fondo: 'marino', ojos: 'normal', boca: 'linea', piso: 1180, w: 560, corte: 'seco', fuerza: .08 }); $(B).insertAdjacentHTML('beforeend', '<div class="vw" id="wb" style="top:290px">Abriendo Word…<i><u id="wu" style="width:3%"></u></i></div>'); mira('bp', M('b') + .1, 0, -18); TL.to('#wu', { width: '4%', duration: 1.4 }, M('b')); S('tic', M('b') + .4, 1); S('toc', M('b') + .9, 1);
const Q = esc('s', 'azul'), q0 = M('c'), q1 = M('e'), q2 = M('g'); escena(Q, q0, q2); corte(q0, 'latigo', Q); fondoRayos(Q, q0, q2, 260, 1400, .1);
toma(Q, 'v1', 'alto', q0, q1, { y: 0, h: 960, abajo: true }); toma(Q, 'v2', 'orbita', q1, q2, { y: 0, h: 960, abajo: true }); escena('#v1', q0, q1); escena('#v2', q1, q2); destello(q1, '#fff', .25);
$(Q).insertAdjacentHTML('beforeend', `<i class="linea-medio" style="top:952px"></i><div class="minuto" id="mi">MINUTO 3</div>
<svg class="coh" id="c1" viewBox="0 0 150 260" style="left:470px;top:330px"><path d="M75 6 Q118 60 118 130 L118 250 L32 250 L32 130 Q32 60 75 6 Z" fill="#fff" stroke="#0E1A33" stroke-width="10"/><circle cx="75" cy="120" r="22" fill="#1768F8" stroke="#0E1A33" stroke-width="8"/><path d="M32 216 L118 216" stroke="#FF8A00" stroke-width="16"/></svg>
<svg class="coh" id="c2" viewBox="0 0 150 300" style="left:470px;top:576px"><path d="M32 6 L118 6 L118 190 L146 236 L4 236 L32 190 Z" fill="#E9EDF4" stroke="#0E1A33" stroke-width="10"/><path d="M32 60 L118 60" stroke="#FF8A00" stroke-width="16"/><path d="M50 240 Q75 330 100 240 Z" fill="#FF8A00"/></svg>
<div class="pro"><b id="pt">Abriendo Word…</b><div><i id="pb"></i></div></div>`);
gsap.set('#c1,#c2', { rotation: 28, transformOrigin: '50% 50%' }); gsap.set('#c1', { x: 60, y: 10 }); gsap.set('#c2', { x: -58, y: -22 }); const ts = P(2, 5);
TL.to('#c2', { x: -240, y: 360, rotation: 190, duration: 1.7, ease: 'power1.in' }, ts).to('#c1', { x: 330, y: -250, duration: 2.2, ease: 'power1.in' }, ts + .1).to('#c2', { autoAlpha: 0, duration: .25 }, ts + .95); S('soplo', ts, 1.4); S('golpe', ts, 1);
TL.set('#mi', { textContent: 'MINUTO 9' }, q1).fromTo('#mi', { scale: 1.5 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false }, q1); TL.set('#c1', { x: -520, y: 160, rotation: 78, scale: .8 }, q1).to('#c1', { x: 640, y: -60, rotation: 100, duration: q2 - q1, ease: 'none' }, q1);
pjc(Q, 'mq', { w: 430, cx: 250, piso: 1470 }); cara('mq', q0, { ojos: 'normal', boca: 'feliz' }); habla('mq', 3, 3); cara('mq', F(5), { ojos: 'x' }); habla('mq', 5, 5, 'triste');
TL.to('#pb', { width: '4%', duration: 3 }, q0).to('#pb', { width: '5%', duration: 2 }, q1).set('#pt', { textContent: 'Word no responde' }, F(5)).set('#pb', { background: '#FF4D4D' }, F(5)); S('error', F(5), 1); sacudir(F(5), 14, .35);
const G = plano('g', 'desp2', M('g'), M('h'), { corte: 'destello', zoom: [1.0, 1.18] }); titular(G, 'tg', 'Llega porque|<b>va soltando peso</b>', 290, P(6, 7), null, { tam: 104 }); aviso(G, 'Imágenes: NASA', 1600); S('cohete', M('g'), .9);
const H = solo('h', M('h'), M('i'), { fondo: 'naranja', ojos: 'normal', boca: 'dientes', w: 700, piso: 1170, cejas: -14 }); ['Memes 2019', 'Juego viejo', 'Barra rara'].forEach((x, i) => { obj(H, 'caja', 'cj' + i, 330 + (i % 2) * 40, 470 - i * 150, 300); TL.from('#cj' + i, { y: -900, duration: .3, ease: 'bounce.out' }, M('h') + .15 + i * .35); S('caja', M('h') + .35 + i * .35, 1); $(H).insertAdjacentHTML('beforeend', `<div class="etq" id="ce${i}" style="left:${370 + (i % 2) * 40}px;top:${560 - i * 150}px">${x}</div>`); aparece('#ce' + i, M('h') + .42 + i * .35); }); agacha('hp', M('h') + .4, .9, .84);
cierrePrecio({ t0: M('i'), tv: P(8, 4), nombre: 'Chuta Express', valor: '$10', nota: 'Por remoto, sin formatear<br>Con reporte de antes y después', normal: '$12' });
TL.to('#cpx', { y: 1500, rotation: 6, duration: .3, ease: 'power2.in' }, F(9) - .16).to('#cpp-w', { y: 470, scale: 1.75, transformOrigin: '50% 90%', duration: .36, ease: 'back.out(1.3)' }, F(9) - .05); rotulo('#cp', 'rcp', 'Antes de Chuta Express', 130, 330, F(9) + .1, null, { rot: -3 }); habla('cpp', 9, 9, 'triste'); cara('cpp', P(9, 3), { ojos: 'x', boca: 'triste' }); S('desinfla', P(9, 3), 1.2);
subs3({ porFrase: { 2: { y: 1000 }, 3: { y: 1000 }, 4: { y: 1000 }, 5: { y: 1000 }, 7: { cls: 'az' }, 8: { y: 1275 }, 9: { y: 1275 } } });
