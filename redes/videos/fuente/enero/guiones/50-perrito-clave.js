//== clips
perro = coverr-labrador-laying-on-the-grass-1780 desde=4.6 dur=3 foco=66
perroc = coverr-golden-retriever-eating-a-snack-1013 desde=8.6 dur=4 modo=cuadro foco=66
perrod = coverr-labrador-laying-on-the-grass-1780 desde=3.6 dur=4 modo=cuadro foco=60
figura = ia:108 desde=2.4 dur=3.6 foco=50
perro2 = coverr-labrador-laying-on-the-grass-1780 desde=5.6 dur=6 foco=68
//== voz
!vel=1.2 pausa=0.1
@a
Este perrito sabe tu contraseña. | pausa=0.15
@b
Porque tu contraseña es su nombre.
@c
Con el año. Y un signo de admiración al final, para despistar.
@d
Y su nombre está en todas tus fotos. | pausa=0.2
@e
[G] Gracias, Rocky. | pausa=0.35
@f
Hoy es el Día de la Protección de Datos. Cámbiala por una frase larga y rara.
@g
Algo como: mi tía come mote a las tres. Esa no. Inventa la tuya.
@h
Y prende la verificación en dos pasos. Así, aunque la adivinen, les falta tu celular. | pausa=0.2
@i
Rocky, tú tranquilo. No es tu culpa.
//== css
.clv{position:absolute;left:60px;right:120px;top:560px;z-index:14;background:#fff;border:9px solid #0E1A33;border-radius:44px;padding:44px 44px 40px;color:#0E1A33;box-shadow:0 24px 54px rgba(8,14,30,.4);font-family:"Poppins",sans-serif}
.clv small{display:block;font:600 40px/1 "Poppins",sans-serif;color:#5B6B8C;margin-bottom:24px}
.clv div.c{height:150px;border:7px solid #1768F8;border-radius:26px;display:flex;align-items:center;padding:14px 30px 0;font:800 96px/1 "Baloo 2",sans-serif;white-space:nowrap;overflow:hidden}
.clv div.c.f{font-size:57px}
.clv div.b{height:34px;border-radius:17px;background:#DCE6FB;margin-top:26px;overflow:hidden}
.clv div.b i{display:block;height:100%;width:0;background:#FF4D4D}
.clv p{margin:18px 0 0;font:700 44px/1 "Poppins",sans-serif}
.pie-f{position:absolute;z-index:17;font:700 46px/1.2 "Poppins",sans-serif;color:#0E1A33;background:#fff;border-radius:18px;padding:16px 26px 12px;box-shadow:0 10px 24px rgba(8,14,30,.35)}
.cald{position:absolute;left:300px;top:300px;width:440px;z-index:15;border-radius:40px;overflow:hidden;border:9px solid #0E1A33;background:#fff;text-align:center;box-shadow:0 20px 0 rgba(14,26,51,.35)}
.cald b{display:block;background:#FF4D4D;color:#fff;font:800 74px/1 "Baloo 2",sans-serif;padding:26px 0 14px}
.cald span{display:block;font:800 270px/1 "Baloo 2",sans-serif;color:#0E1A33;padding-top:34px}
//== guion
montarV({ cola: 1.4 }); pista('alegre', { desde: 12 });
const A = plano('a', 'perro', 0, M('b'), { velo: .25, zoom: [1.2, 1.3], panY: [8, 9] }); titular(A, 'ta', 'Este perrito|<b>sabe tu contraseña</b>', 235, 0, null, { tam: 98 });
const B = esc('b', 'azul'); escena(B, M('b'), M('d')); corte(M('b'), 'zoom', B); fondoRayos(B, M('b'), M('d'), 510, 800, .12);
$(B).insertAdjacentHTML('beforeend', '<div class="clv" id="cv"><small>Contraseña</small><div class="c"><span id="cx"></span><span id="cur" style="color:#1768F8">|</span></div><div class="b"><i id="cb"></i></div><p id="cp">&nbsp;</p></div>'); aparece('#cv', M('b') + .03, { son: 'soplo' }); for (let t = M('b'); t < M('d'); t += .5) TL.set('#cur', { opacity: 0 }, t + .25).set('#cur', { opacity: 1 }, t + .5);
const teclea = (q, txt, t0, paso, base = '') => { for (let i = 1; i <= txt.length; i++) { TL.set(q, { textContent: base + txt.slice(0, i) }, t0 + (i - 1) * paso); S('tecla', t0 + (i - 1) * paso, 1.1); } };
teclea('#cx', 'Rocky', P(1, 5) - .1, .1); teclea('#cx', '2020', P(2, 2) - .05, .1, 'Rocky'); teclea('#cx', '!', P(2, 6), .1, 'Rocky2020'); TL.to('#cb', { width: '12%', duration: .3 }, P(1, 5)).to('#cb', { width: '20%', duration: .3 }, P(2, 2)); TL.set('#cp', { textContent: 'Muy fácil de adivinar', color: '#FF4D4D' }, P(2, 10)); S('error', P(2, 10), .7);
pjc(B, 'bm', { w: 330, cx: 780, piso: 582 }); sinSombra('bm', M('b'), .01); cara('bm', M('b'), { ojos: 'normal', boca: 'feliz' }); mira('bm', M('b') + .3, -10, 16); cara('bm', P(2, 6), { boca: 'dientes', cejas: -14 });
const D = esc('d', 'naranja'); escena(D, M('d'), M('e')); corte(M('d'), 'latigo', D); fondoRayos(D, M('d'), M('e'), 510, 800, .12); tarjetaV(D, 'f1', 'perroc', M('d') + .05, M('e'), { x: 60, y: 290, w: 560, h: 560, rot: -6 }); tarjetaV(D, 'f2', 'perrod', M('d') + .55, M('e'), { x: 380, y: 640, w: 560, h: 560, rot: 5 });
$(D).insertAdjacentHTML('beforeend', '<div class="pie-f" id="pf1" style="left:110px;top:800px">Rocky, 3 meses · 2020</div><div class="pie-f" id="pf2" style="left:470px;top:1130px">Rocky en el parque</div>'); pop('#pf1', M('d') + .35); pop('#pf2', M('d') + .9);
const E = plano('e', 'figura', M('e'), M('f'), { corte: 'falla', zoom: [1.0, 1.3], velo: .2 }); rotulo(E, 're', '«Gracias, Rocky»', 190, 1120, M('e') + .15, null, { rot: -3 }); S('trueno', M('e') + .3, .8); S('latido', M('e') + .6, 1.6);
const G = esc('f', 'azul'); escena(G, M('f'), P(5, 9) - .05); corte(M('f'), 'cortina', G); fondoRayos(G, M('f'), M('g'), 510, 640, .12); $(G).insertAdjacentHTML('beforeend', '<div class="cald" id="ca"><b>ENERO</b><span>28</span></div>'); aparece('#ca', M('f') + .05, { son: 'golpe' }); titular(G, 'tg', 'Protección|<b>de Datos</b>', 860, P(5, 6) - .1, null, { tam: 116 });
const g0 = P(5, 9) - .05, H = esc('g', 'azul'); escena(H, g0, M('h')); corte(g0, 'latigo', H); fondoRayos(H, g0, M('h'), 510, 800, .1); titular(H, 'th', 'Una frase|<b>larga y rara</b>', 260, P(5, 12) - .1, null, { tam: 112 });
$(H).insertAdjacentHTML('beforeend', '<div class="clv" id="cw"><small>Contraseña nueva</small><div class="c f"><span id="cy"></span></div><div class="b"><i id="cb2"></i></div><p id="cq">&nbsp;</p></div>'); aparece('#cw', g0 + .1, { son: 'pop' }); teclea('#cy', 'mi-tia-come-mote-a-las-3', P(6, 2), .056); TL.to('#cb2', { width: '96%', background: '#1FBF75', duration: 1.7, ease: 'none' }, P(6, 2)).set('#cq', { textContent: 'Difícil de adivinar', color: '#12935A' }, P(6, 8)); S('bien', P(6, 8), 1);
estampaEn(H, 'en', 'ESA NO', 260, 640, 'r', 170); estampa('#en', P(6, 9)); S('error', P(6, 9), .8); rotulo(H, 'rh', 'Inventa la tuya', 250, 1090, P(6, 11), null, { rot: -4, cls: 'n' });
const I = esc('h', 'marino'); escena(I, M('h'), M('i')); corte(M('h'), 'seco', I); fondoRayos(I, M('h'), M('i'), 510, 800, .1); titular(I, 'ti', 'Verificación|<b>en 2 pasos</b>', 280, M('h') + .05, null, { tam: 112 }); notif('n1', { titulo: 'Tu código', texto: '482 913 · no lo compartas', color: '#1768F8', icono: '#' }, P(7, 6) - .1, M('i'), 620); estampaEn(I, 'es2', 'SIN CELULAR, NO ENTRA', 70, 900, 'r', 78); estampa('#es2', P(7, 11)); S('golpe', P(7, 11), 1);
const J = plano('i', 'perro2', M('i'), window.__dur, { corte: 'cortina', zoom: [1.2, 1.26], panY: [8, 9] }); titular(J, 'tj', 'Rocky, tranquilo:|<b>no es tu culpa</b>', 235, M('i') + .05, null, { tam: 90 }); pieWA(J, Ff(8) + .05, 1440, 'Tu pana de las compus en Cuenca');
subs3({ porFrase: { 1: { y: 1210 }, 2: { y: 1210 }, 3: { y: 1330, cls: 'az' }, 4: { y: 1290 }, 6: { y: 1290 }, 7: { y: 1210 }, 8: { y: 1130 } } });
