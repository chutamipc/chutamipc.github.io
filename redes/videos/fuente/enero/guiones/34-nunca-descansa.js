//== clips
foco = coverr-light-bulb-turning-on-and-off-5654 desde=5.9 dur=2.2 foco=50 acerca=1.05
ojo = user-ai-generation-yvtSFIfk9O desde=0 dur=1.9 foco=52
apaga = coverr-a-man-shutting-down-his-pc-after-working-on-it-1076 desde=4.4 dur=5 foco=86
cama = coverr-a-man-can-t-fall-asleep-on-a-bed-in-the-middle-of-a-field-9469 desde=0.4 dur=4.6 vel=2 acerca=1.9
correr = coverr-running-on-the-treadmill-4508 desde=3 dur=7 foco=74 vel=1.6
harta = coverr-a-girl-working-at-her-office-desk-feeling-tired-2989 desde=2.6 dur=5 foco=62
perro = coverr-dog-sleeping-on-the-floor-5220 desde=8 dur=2.4 foco=26
gato = coverr-kitten-yawning-488 desde=3.6 dur=4.5 foco=52
//== css
.adm{position:absolute;left:46px;right:104px;top:330px;height:760px;border-radius:34px;background:#0E1A33;border:7px solid #fff;overflow:hidden;z-index:14;box-shadow:0 26px 60px rgba(8,14,30,.55);color:#fff;font-family:"Poppins",sans-serif}
.adm__b{height:92px;background:#1768F8;display:flex;align-items:center;padding:0 32px;font:700 38px/1 "Poppins",sans-serif}
.adm__m{position:absolute;left:0;top:92px;bottom:0;width:300px;background:#16264A;padding:26px 0}
.adm__m p{margin:0;padding:20px 26px;font:600 34px/1.15 "Poppins",sans-serif;color:#B9C6E4}.adm__m p.on{background:#1768F8;color:#fff}
.adm__c{position:absolute;left:330px;right:30px;top:122px}
.adm__c h4{margin:0 0 14px;font:800 62px/1 "Baloo 2",sans-serif}
.adm__g{height:240px;border:5px solid #4C8CFF;border-radius:12px;overflow:hidden;background:#0A1428}
.adm__d{margin-top:26px;padding:16px 24px 12px;border-radius:22px}
.adm__d span{display:block;font:600 36px/1.2 "Poppins",sans-serif;color:#B9C6E4}.adm__d b{display:block;font:800 84px/1.05 "Baloo 2",sans-serif}
.menu{position:absolute;left:150px;width:660px;top:640px;border-radius:40px;background:rgba(255,255,255,.97);z-index:14;padding:24px;box-shadow:0 26px 60px rgba(8,14,30,.55);font:700 62px/1 "Poppins",sans-serif;color:#0E1A33}
.menu p{margin:0;padding:34px 36px 30px;border-radius:26px;display:flex;align-items:center;gap:26px}
.menu i{width:58px;height:58px;border-radius:50%;border:9px solid currentColor;border-top-color:transparent;flex:none}
//== voz
!vel=1.24 pausa=0.08
@a
Apagas tu laptop todas las noches.
@b
Y aun así, nunca descansa. | pausa=0.3
@c
Cuando le das a Apagar, Windows, de fábrica, no la apaga del todo.
@d
La deja medio dormida, para prender más rápido mañana.
@e
Suena bonito. Tus programas sí se cierran, pero algunos errores de Windows se quedan ahí, dando vueltas.
@f
[L] ¡Llevo veintitrés días sin dormir, ñaño! | pausa=0.25
@g
Compruébalo tú: Administrador de tareas, Rendimiento, CPU. || Compruébalo tú: Administrador de tareas, Rendimiento, ce pe u.
@h
Donde dice Tiempo activo, ahí está la verdad. | pausa=0.2
@i
El arreglo es gratis: una vez por semana, en vez de Apagar, dale a Reiniciar.
@j
[L] Por fin... ocho horitas. | pausa=0.3
@l
Si después de reiniciar sigue lenta, escríbenos: el diagnóstico es gratis. | pausa=0.2
@k
¿Y la tuya, cuántos días llevaba despierta?
//== guion
montarV({ cola: 1.4 }); pista('trap2', { desde: 14 });
const A = plano('a', 'foco', 0, M('b') - .06, { velo: .35 });
titular(A, 'ta', 'Tu laptop|<u>nunca se apaga</u>', 330, 0, null, { tam: 112 });
const B = plano('b', 'ojo', M('b') - .06, M('c'), { corte: 'destello', zoom: [1.0, 1.22], velo: .2 }); S('trueno', M('b') - .05, 1.1); sacudir(M('b'), 16, .4);
const C = plano('c', 'apaga', M('c'), M('d'), { corte: 'seco' });
$(C).insertAdjacentHTML('beforeend', '<div class="menu" id="m1"><p id="m1a"><svg viewBox="0 0 24 24"><path d="M12 3v9"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/></svg>Apagar</p><p id="m1b"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3.5v5h-5"/></svg>Reiniciar</p></div>');
aparece('#m1', M('c') + .1, { son: 'pop' }); TL.to('#m1a', { background: '#1768F8', color: '#fff', duration: .1 }, P(2, 4)); S('clic', P(2, 4), 1.2); TL.to('#m1', { scale: .95, duration: .08, yoyo: true, repeat: 1 }, P(2, 4));
const D = plano('d', 'cama', M('d'), M('e'), { corte: 'latigo' }); rotulo(D, 'rd', 'medio dormida', 250, 420, P(3, 2), M('e'), { rot: -5 });
const E = solo('e', M('e'), M('f'), { fondo: 'naranja', ojos: 'normal', boca: 'linea', w: 520, piso: 1080, corte: 'seco' }); ['Navegador', 'Música', 'Documento'].forEach((x, i) => { const q = etiqueta(E, 'ap' + i, x + ' &nbsp;×', [70, 420, 250][i], 270 + i * 120, 'gr', -3 + i * 3); pop(q, M('e') + .1 + i * .12); TL.to(q, { scale: 0, rotation: 30, duration: .16, ease: 'power2.in' }, P(4, 5) + i * .16); S('pop', P(4, 5) + i * .16, .9); });
$(E).insertAdjacentHTML('beforeend', '<div id="orb" style="position:absolute;left:505px;top:850px;width:0;height:0;z-index:22"></div>'); ['0x7F', 'Error', '0x1A', '¡Ups!'].forEach((x, i) => $('#orb').insertAdjacentHTML('beforeend', `<div class="err" id="er${i}">${x}</div>`)); gsap.set('.err', { autoAlpha: 0 });
const oe = P(4, 8), gi = { a: 0 }; TL.set('.err', { autoAlpha: 1 }, oe).from('.err', { scale: 0, duration: .3, ease: 'back.out(2)', stagger: .06, immediateRender: false }, oe).to(gi, { a: Math.PI * 2.6, duration: M('f') - oe, ease: 'none', onUpdate: () => [0, 1, 2, 3].forEach(i => gsap.set('#er' + i, { x: Math.cos(gi.a + i * Math.PI / 2) * 330, y: Math.sin(gi.a + i * Math.PI / 2) * 330 })) }, oe); [0, .35, .7].forEach(d => S('error', oe + d, .6)); cara('ep', oe, { ojos: 'espiral', boca: 'onda' }); espirales('ep', oe, M('f'));
const G = esc('f', 'marino'); escena(G, M('f'), M('g')); corte(M('f'), 'zoom', G); fondoRayos(G, M('f'), M('g'), 510, 900, .16);
pjc(G, 'lf', { w: 860, cx: 505, piso: 1130 }); cara('lf', M('f'), { ojos: 'espiral', boca: 'dientes' }); tiembla('lf', M('f') + .1, M('g') - .1); llora('lf', M('f') + .2, M('g')); sacudir(M('f'), 20, .4);
const H = esc('g', 'azul'); escena(H, M('g'), M('i')); corte(M('g'), 'latigo', H); fondoRayos(H, M('g'), M('i'), 510, 700, .1);
$(H).insertAdjacentHTML('beforeend', `<div class="adm" id="adm"><div class="adm__b">Administrador de tareas</div><div class="adm__m"><p>Procesos</p><p id="ren">Rendi-<br>miento</p><p>Inicio</p><p>Usuarios</p></div><div class="adm__c"><h4>CPU</h4><div class="adm__g"><svg viewBox="0 0 600 240" width="100%" height="100%" preserveAspectRatio="none"><path id="graf" d="M0 210 L40 190 80 200 120 120 160 150 200 60 240 100 280 40 320 90 360 30 400 80 440 50 480 110 520 40 560 70 600 30" fill="none" stroke="#4C8CFF" stroke-width="8"/></svg></div><div class="adm__d" id="tact"><span>Tiempo activo</span><b id="reloj">23:04:17:09</b></div></div></div>`);
aparece('#adm', M('g') + .05, { son: 'soplo' }); TL.set('#ren', { className: 'on' }, P(6, 5)); S('clic', P(6, 5), 1); TL.from('#graf', { drawSVG: '0%', duration: 1.6, ease: 'none' }, M('g') + .4);
for (let i = 0; i < 14; i++) TL.set('#reloj', { textContent: `23:04:17:${String(9 + i).padStart(2, '0')}` }, M('g') + .4 + i * .35);
TL.to('#tact', { background: '#FF8A00', duration: .12 }, P(7, 2)).to('#tact span', { color: '#0E1A33', duration: .12 }, P(7, 2)).to('#tact', { scale: 1.12, x: -30, duration: .3, ease: 'back.out(3)' }, P(7, 2)); S('campana', P(7, 2), .8);
rotulo(H, 'rh', '¡23 días!', 560, 1110, P(7, 5), M('i'), { rot: -6 });
const I = plano('i', 'harta', M('i'), M('j'), { corte: 'cortina' }); $(I).insertAdjacentHTML('beforeend', '<div class="menu" id="m2"><p id="m2a"><svg viewBox="0 0 24 24"><path d="M12 3v9"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/></svg>Apagar</p><p id="m2b"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3.5v5h-5"/></svg>Reiniciar</p></div>');
aparece('#m2', M('i') + .3, { son: 'pop' }); titular(I, 'ti', '1 vez | <b>por semana</b>', 330, P(8, 4), null, { tam: 104 }); TL.to('#m2a', { opacity: .3, duration: .15 }, P(8, 10)); TL.to('#m2b', { background: '#FF8A00', duration: .1 }, P(8, 13)).to('#m2b', { scale: 1.08, duration: .25, ease: 'back.out(3)' }, P(8, 13)); S('clic', P(8, 13), 1.3); S('bien', P(8, 13) + .1, 1); TL.to('#m2b svg', { rotation: 720, transformOrigin: '50% 50%', duration: 1.2, ease: 'power2.inOut' }, P(8, 13));
const J = plano('j', 'perro', M('j'), M('l'), { corte: 'seco', zoom: [1.02, 1.09] }); pega('pj', { x: 560, y: 640, w: 440, rot: 8, entra: 'der' }, M('j') + .05, M('l')); cara('pj', M('j'), { ojos: 'linea', boca: 'linea' }); ['Z', 'z', 'Z'].forEach((z, i) => signo('#j', z, 690 + i * 70, 620 - i * 70, M('j') + .5 + i * .35, { tam: 130 }));
const K = plano('k', 'gato', M('k'), window.__dur, { corte: 'seco', zoom: [1.0, 1.12] }); titular(K, 'tk', '¿Cuántos días|<b>llevaba la tuya?</b>', 300, M('k') + .05, null, { tam: 100 }); pieWA(K, Ff(11) - .3, 1440, 'Diagnóstico gratis');
cierre3({ t0: M('l'), t1: M('k'), titulo: '¿Sigue <span class="hl">lenta?</span>', sub: 'Diagnóstico gratis · Cuenca y remoto' });
subs3({ porFrase: { 4: { y: 1300, cls: 'az' }, 6: { y: 1290 }, 7: { y: 1290 }, 10: { y: 1190 }, 11: { y: 1130 } } });
