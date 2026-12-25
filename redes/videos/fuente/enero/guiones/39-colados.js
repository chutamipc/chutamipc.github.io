//== clips
dragon = ia:383 desde=0 dur=4 foco=50
pingu2 = ia:393 desde=2.0 dur=2.8 foco=80>72
trex = ia:400 desde=0 dur=4.6 foco=20
pingu = ia:393 desde=0 dur=4.6 foco=46>80
loro = ia:275 desde=0 dur=4.9
alien = ia:362 desde=0 dur=4.6 foco=50>62
calab = ia:363 desde=3.2 dur=3 foco=76>62
//== voz
!vel=1.24 pausa=0.08
@a
Prendes tu laptop, y estos colados entran antes que tú. | pausa=0.15
@b
Este es de un juego que borraste hace dos años. Todavía viene.
@c
Este es de una impresora que ya ni tienes.
@d
Este solo viene a decirte que hay una versión nueva. Todos los días.
@e
Y este... nadie sabe quién es. | pausa=0.25
@f
[L] ¡Y todos comen de mi memoria! | pausa=0.2
@g
Sácalos así: Control, Shift, Escape. Entra en Aplicaciones de inicio.
@h
Clic derecho, Deshabilitar.
@i
No se borra nada: solo dejan de entrar solos.
@j
Eso sí: al antivirus déjalo pasar. Y si dudas de alguno, pregúntanos.
@k
¿Cuántos colados tenía la tuya?
//== css
.ctx{position:absolute;left:430px;top:640px;width:460px;border-radius:26px;background:#fff;border:7px solid #0E1A33;z-index:32;padding:14px;font:700 50px/1 "Poppins",sans-serif;color:#0E1A33;box-shadow:0 24px 50px rgba(8,14,30,.5)}
.ctx p{margin:0;padding:24px 26px 20px;border-radius:16px}
//== guion
montarV({ cola: 1.1 }); pista('fiesta', { desde: 14 });
const t1 = M('b'), l0 = [['trex', 0], ['pingu', .5], ['calab', 1.0], ['dragon', 1.5], ['alien', 2.0]];
l0.forEach((x, i) => { plano('m' + i, x[0], x[1], i < 4 ? l0[i + 1][1] : t1, { corte: 'nada', velo: .4 }); if (i) { S('golpe', x[1], .7); TL.fromTo('#zoom', { scale: 1.14 }, { scale: 1, duration: .24, ease: 'power3.out', immediateRender: false }, x[1]); } });
titular('#peg', 'ta', 'Tu laptop|está llena de|<b>COLADOS</b>', 290, 0, t1, { tam: 116 }); S('timbre', .1, .8);
const zz = P(1, 8), B = plano('b', 'calab', M('b'), zz, { corte: 'zoom' }); rotulo(B, 'rb', 'Un juego que ya borraste', 60, 330, M('b') + .1, null, { rot: -4 });
const B2 = plano('b2', 'pingu2', zz, M('c'), { corte: 'seco' }); rotulo(B2, 'rb2', '«Todavía vengo»', 200, 330, zz + .05, null, { rot: 4, cls: 'r' });
const C = plano('c', 'trex', M('c'), M('d'), { corte: 'falla' }); rotulo(C, 'rc', 'La impresora del 2015', 110, 330, M('c') + .1, null, { rot: -4, cls: 'n' }); S('trueno', M('c') + .3, 1); sacudir(M('c') + .3, 18, .5);
const D = plano('d', 'loro', M('d'), M('e'), { corte: 'latigo' }); rotulo(D, 'rd', '«Hay versión nueva»', 90, 300, P(3, 5), null, { rot: -4 });
[0, .45, .9].forEach((d, i) => { const q = etiqueta(D, 'nv' + i, '¡Versión nueva!', 80 + i * 130, 760 + i * 120, 'gr n', -6 + i * 5); pop(q, P(3, 11) + d * .6); S('bip', P(3, 11) + d * .6, 1); });
const E = plano('e', 'alien', M('e'), M('f'), { corte: 'falla', zoom: [1.0, 1.45] }); rotulo(E, 're', '¿¿¿ ???', 330, 330, P(4, 2) + .2, null, { rot: -3, cls: 'am' }); S('magia', M('e') + .2, .9);
solo('f', M('f'), M('g'), { fondo: 'naranja', ojos: 'normal', boca: 'dientes', frases: [5, 5], cejas: 14, tiembla: 6, w: 900 });
const G = esc('g', 'azul'); escena(G, M('g'), M('k')); corte(M('g'), 'latigo', G); fondoRayos(G, M('g'), M('k'), 510, 800, .1);
titular(G, 't0', '¡Fuera!', 290, M('g') + .05, P(6, 5) - .1, { tam: 130 }); atajo(G, 'tk9', ['Ctrl', 'Shift', 'Esc'], 620, [P(6, 2), P(6, 3), P(6, 4)]); TL.to('#tk9', { autoAlpha: 0, scale: .5, duration: .2 }, P(6, 5) - .1);
tareas(G, 'tm', { y: 300, t0: P(6, 5) - .02, pestanas: ['Procesos', 'Rendimiento', 'Inicio'], activa: 0, cab: ['Aplicaciones de inicio', 'Entra'], filas: [['Juego viejo', 'Sí'], ['Impresora 2015', 'Sí'], ['Avisador', 'Sí'], ['??? raro', 'Sí'], ['Antivirus', 'Sí']] });
raton(G, 'rt', 960, 1300, 660, 420, P(6, 7), { d: .4 }); TL.set('#tm-p0', { className: '' }, P(6, 7)).set('#tm-p2', { className: 'on' }, P(6, 7)); titular(G, 'tg', 'En Windows 10: pestaña <b>Inicio</b>', 1130, P(6, 7) + .1, M('i') - .05, { tam: 62 });
$(G).insertAdjacentHTML('beforeend', '<div class="ctx" id="cx"><p>Habilitar</p><p id="cxd">Deshabilitar</p></div>'); gsap.set('#cx', { autoAlpha: 0 });
const q7 = F(7); TL.to('#rt', { x: -170, y: 180, duration: .3, ease: 'power2.inOut' }, q7 - .28).set('#cx', { autoAlpha: 1 }, q7 + .1).from('#cx', { scale: .6, transformOrigin: '0 0', duration: .18, ease: 'back.out(2)', immediateRender: false }, q7 + .1); S('clic', q7 + .08, 1.4);
TL.to('#rt', { x: 60, y: 420, duration: .3, ease: 'power2.inOut' }, P(7, 2) - .1).to('#cxd', { background: '#FF8A00', duration: .08 }, P(7, 2) + .2).set('#cx', { autoAlpha: 0 }, P(7, 2) + .5).set('#rt', { autoAlpha: 0 }, P(7, 2) + .55); S('clic', P(7, 2) + .22, 1.5);
[0, 1, 2, 3].forEach(i => { const t = P(7, 2) + .55 + i * .28; TL.set(`#tm-f${i} .num`, { textContent: 'No', color: '#FF4D4D' }, t).to(`#tm-f${i}`, { opacity: .45, x: -14, duration: .16 }, t); S('zip', t, .7); });
titular(G, 'ti', 'No se borra nada', 1130, M('i'), M('j') - .02, { tam: 92 });
TL.to('#tm-f4', { background: '#1FBF75', scale: 1.05, duration: .25, ease: 'back.out(2)' }, P(9, 3)); S('bien', P(9, 3), 1); titular(G, 'tj', '<b>El antivirus se queda</b>', 1130, P(9, 3), null, { tam: 84 });
cierre3({ t0: M('k'), titulo: '¿Y la tuya, <span class="hl">cuántos?</span>', tam: 138, sub: '¿Dudas de alguno? Pregúntanos gratis' });
subs3({ porFrase: { 5: { cls: 'az' }, 6: { y: 1290 }, 7: { y: 1290 }, 8: { y: 1290 }, 9: { y: 1290 }, 10: { y: 1195 } } });
