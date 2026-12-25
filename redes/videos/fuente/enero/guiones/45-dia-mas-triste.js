//== clips
lluvia = ia:73 desde=0 dur=5 foco=36
perro = coverr-dog-sleeping-on-the-floor-5220 desde=.6 dur=6 foco=38>42
taza = ia:73 desde=3 dur=4.6 foco=60
//== voz
!vel=1.2 pausa=0.1
@a
Tu laptop se puso azul... de la pena. | pausa=0.2
@b
Dicen que hoy es el día más triste del año.
@c
[L] Hoy no puedo... hoy no puedo. | pausa=0.25
@d
Respira: un pantallazo solito no es el fin del mundo. Se reinicia, y sigue.
@e
Pero si sale a cada rato, te está avisando algo.
@f
Si vuelve a salir, azul o negro, tómale una foto al código. | pausa=0.3
@g
¿No alcanzaste? No pasa nada: Windows suele guardarlo, y lo buscamos nosotros.
@h
Escríbenos, con foto o sin foto. Te decimos el precio antes de tocar nada. | pausa=0.2
@i
[L] ¿Y me das un abrazo?
//== css
.ev{position:absolute;left:44px;right:104px;top:300px;z-index:14;border-radius:34px;background:#fff;border:8px solid #0E1A33;overflow:hidden;color:#0E1A33;box-shadow:0 24px 54px rgba(8,14,30,.45);font-family:"Poppins",sans-serif}
.ev__b{background:#0E1A33;color:#fff;padding:28px 34px 24px;font:700 40px/1 "Poppins",sans-serif}
.ev__f{display:flex;gap:22px;align-items:center;padding:28px 32px;border-top:4px solid #DCE6FB;font:600 42px/1.2 "Poppins",sans-serif}
.ev__f i{flex:none;width:54px;height:54px;border-radius:50%;background:#C9D6F2;display:grid;place-items:center;color:#fff;font:800 40px/1 "Baloo 2",sans-serif;padding-top:8px;font-style:normal}
.lupa{position:absolute;z-index:22;width:330px}
//== guion
montarV({ cola: 1.3 }); pista('triste', { desde: 0 });
const A = pantallaWin('a', 0, M('b'), 'azul', { a: 12 }); titular(A, 'ta', 'Se puso <em>AZUL</em>|de la pena', 252, 0, null, { tam: 104 }); $('#a .pw').style.paddingTop = '560px'; S('error', .05, 1.2); S('desinfla', P(0, 5), 1);
const B = plano('b', 'lluvia', M('b'), M('c'), { corte: 'seco', filtro: 'saturate(.7)' }); rotulo(B, 'rb', 'Lunes 18 de enero', 170, 330, M('b') + .1, null, { rot: -4 }); S('lluvia', M('b'), 1);
solo('c', M('c'), M('d'), { fondo: 'marino', ojos: 'normal', boca: 'triste', frases: [2, 2], fin: 'triste', cejas: -22, llora: true, corte: 'seco', fuerza: .08, w: 880 });
const D = plano('d', 'perro', M('d'), M('e'), { corte: 'seco', zoom: [1.0, 1.1] }); titular(D, 'td', 'Respira|<b>1 vez: no pasa nada</b>', 290, M('d') + .05, null, { tam: 88 });
const E = esc('e', 'marino'); escena(E, M('e'), M('f')); corte(M('e'), 'falla', E); [[70, 330, -6], [420, 560, 5], [120, 820, -3]].forEach(([x, y, r], i) => { $(E).insertAdjacentHTML('beforeend', `<div class="mini" id="mn${i}" style="position:absolute;left:${x}px;top:${y}px;width:500px;height:330px;border-radius:24px;border:8px solid #fff;background:${i === 1 ? '#050608' : '#1257D6'};color:#fff;padding:34px;z-index:${12 + i};font:600 40px/1.2 Poppins,sans-serif;box-shadow:0 20px 44px rgba(0,0,0,.5)"><span style="font-size:96px;line-height:1">:-(</span><br>Tu PC tuvo un problema</div>`); gsap.set('#mn' + i, { rotation: r }); aparece('#mn' + i, M('e') + .1 + i * .5, { son: 'error' }); S('alarma', M('e') + .1 + i * .5, .3); });
rotulo(E, 're', 'No lo ignores', 260, 1160, P(4, 8), null, { rot: -3, cls: 'r' });
const G = pantallaWin('f', M('f'), M('g'), 'negro', { a: 35, codigo: 'MEMORY_MANAGEMENT' }); camaraFoto(G, 'cf', P(5, 7) - .1, Ff(5) + .04); TL.to('#fc', { background: '#FF8A00', color: '#0E1A33', duration: .15 }, P(5, 11));
const H = esc('g', 'azul'); escena(H, M('g'), M('h')); corte(M('g'), 'latigo', H); fondoRayos(H, M('g'), M('h'), 510, 760, .1);
$(H).insertAdjacentHTML('beforeend', '<div class="ev" id="ev"><div class="ev__b">Visor de eventos</div><div class="ev__f"><i>i</i>Windows inició</div><div class="ev__f"><i>i</i>Se conectó al wifi</div><div class="ev__f" id="evx"><i style="background:#FF4D4D">!</i>Error crítico: código 0x1A</div><div class="ev__f"><i>i</i>Se actualizó la hora</div></div><svg class="lupa" id="lu" viewBox="0 0 200 200" style="left:560px;top:760px"><circle cx="80" cy="80" r="58" fill="rgba(255,255,255,.25)" stroke="#0E1A33" stroke-width="16"/><path d="M124 124 L182 182" stroke="#0E1A33" stroke-width="26" stroke-linecap="round"/></svg>');
aparece('#ev', M('g') + .05, { son: 'soplo' }); gsap.set('#lu', { autoAlpha: 0 }); TL.set('#lu', { autoAlpha: 1 }, P(6, 4) - .3).fromTo('#lu', { x: 560, y: -300 }, { x: 40, y: -435, duration: .8, ease: 'power2.inOut', immediateRender: false }, P(6, 4) - .3).to('#lu', { x: 110, y: -205, duration: .6, ease: 'power2.inOut' }, P(6, 8)); TL.to('#evx', { background: '#FFE3C2', duration: .15 }, P(6, 10)); S('campana', P(6, 10), .9);
cierre3({ t0: M('h'), titulo: 'Con foto <span class="hl">o sin foto</span>', tam: 134, sub: 'Se cotiza antes. Si no aceptas, no pagas.' }); habla('czp', 8, 8, 'feliz'); cara('czp', F(8), { ojos: 'normal', cejas: -14 }); brazos('czp', F(8) + .1, -34, .3); S('bien', Ff(8), .8);
subs3({ porFrase: { 0: { y: 1420 }, 5: { y: 1340 }, 4: { y: 1420 }, 6: { y: 1240 }, 7: { y: 1190 }, 8: { y: 1190 } } });
