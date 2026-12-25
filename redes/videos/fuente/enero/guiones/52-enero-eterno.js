//== clips
billetes = ia:258 desde=0 dur=5 foco=50 vel=1.4
tarjeta = coverr-shopping-online-with-tablet desde=1 dur=7 foco=50
cuenta = coverr-woman-counting-her-money-1976 desde=2 dur=4 foco=50
chancho = ia:49 desde=0 dur=5 foco=22
fuegos = ia:51 desde=1 dur=4 foco=50
//== voz
!vel=1.22 pausa=0.1
@a
Enero tiene ochenta y siete días. Tu sueldo, once. | pausa=0.2
@b
Y justo hoy, la laptop decide ponerse mal.
@c
La primera idea es comprar otra: varios cientos de dólares, en cuotas, hasta diciembre.
@d
La segunda idea cuesta cero: saber qué tiene. | pausa=0.15
@e
[L] Nadie me pregunta cómo estoy. | pausa=0.25
@f
Quince minutos, por remoto o en persona. Te decimos qué le pasa, cuánto cuesta, y si vale la pena.
@g
Y si no vale la pena, también te lo decimos. | pausa=0.15
@h
Sobreviviste a enero. Que la laptop no te dañe febrero. | pausa=0.2
@i
[L] ¿Febrero también dura tanto?
//== css
.hojac{position:absolute;left:250px;top:600px;width:530px;z-index:15;border-radius:44px;overflow:hidden;border:10px solid #0E1A33;background:#fff;text-align:center;box-shadow:0 22px 0 rgba(14,26,51,.4)}
.hojac b{display:block;background:#FF4D4D;color:#fff;font:800 88px/1 "Baloo 2",sans-serif;padding:28px 0 14px}
.hojac span{display:block;font:800 330px/1 "Baloo 2",sans-serif;color:#0E1A33;padding-top:40px;height:350px}
.cuo{position:absolute;z-index:20;background:#fff;color:#0E1A33;border:7px solid #0E1A33;border-radius:22px;padding:18px 28px 12px;font:800 54px/1 "Baloo 2",sans-serif;white-space:nowrap;box-shadow:0 12px 26px rgba(8,14,30,.4)}
.chq{position:absolute;left:70px;right:130px;z-index:14;display:flex;align-items:center;gap:28px;background:#fff;border:8px solid #0E1A33;border-radius:36px;padding:34px 36px 26px;color:#0E1A33;font:800 76px/1 "Baloo 2",sans-serif}
.chq i{flex:none;width:92px;height:92px;border-radius:50%;background:#1FBF75;display:grid;place-items:center}
.chq svg{width:58px;height:58px;fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
//== guion
montarV({ cola: 1.3 }); pista('trap', { desde: 0 });
const A = plano('a', 'billetes', 0, M('b'), { velo: .3, zoom: [1.0, 1.15] }); $(A).insertAdjacentHTML('beforeend', '<div class="hojac" id="hc"><b>ENERO</b><span id="hn">1</span></div>'); titular(A, 'ta', 'Enero:|<u>87 días</u>', 260, 0, null, { tam: 122 });
const t87 = P(0, 3) - .1; for (let i = 0; i < 16; i++) { TL.set('#hn', { textContent: Math.round(1 + 86 * (i + 1) / 16) }, .1 + i * Math.max(.05, (t87) / 16)); S('clic', .1 + i * Math.max(.05, t87 / 16), .7); } TL.fromTo('#hc', { rotation: -3 }, { rotation: 3, duration: .12, yoyo: true, repeat: 11, ease: 'sine.inOut' }, .1); S('golpe', t87, 1.2); rotulo(A, 'ra', 'Tu sueldo: 11 días', 130, 1165, P(0, 7) - .1, null, { rot: -4, cls: 'n' }); S('desinfla', P(0, 7), 1);
solo('b', M('b'), M('c'), { fondo: 'marino', ojos: 'x', boca: 'onda', acc: ['termometro', 'venda'], corte: 'falla', tiembla: 6, w: 880, fuerza: .1 }); S('error', M('b') + .2, .8);
const C = plano('c', 'tarjeta', M('c'), M('d'), { corte: 'latigo' }); titular(C, 'tc', 'Idea 1:|<u>comprar otra</u>', 270, M('c') + .05, null, { tam: 108 }); const cu = P(2, 11) - .1; for (let i = 0; i < 12; i++) { const q = 'cu' + i, t = cu + i * .1; $(C).insertAdjacentHTML('beforeend', `<div class="cuo" id="${q}" style="left:${60 + (i % 3) * 210}px;top:${580 + Math.floor(i / 3) * 130 + (i % 2) * 20}px;z-index:${20 + i}">Cuota ${i + 1} de 12</div>`); gsap.set('#' + q, { autoAlpha: 0, rotation: R(-8, 8) }); TL.set('#' + q, { autoAlpha: 1 }, t).from('#' + q, { scale: 1.8, duration: .16, ease: 'power3.in', immediateRender: false }, t); S('moneda', t, .5); }
const D = plano('d', 'chancho', M('d'), M('e'), { corte: 'zoom', zoom: [1.0, 1.12] }); titular(D, 'td', 'Idea 2:|<b>saber qué tiene</b>', 270, M('d') + .05, null, { tam: 100 }); estampaEn(D, 'es', '$0', 330, 740, '', 270); estampa('#es', P(3, 4)); S('campana', P(3, 4), 1); S('moneda', P(3, 4) + .1, 1.2);
solo('e', M('e'), M('f'), { fondo: 'azul', ojos: 'normal', boca: 'triste', frases: [4, 4], fin: 'triste', cejas: -22, w: 880, corte: 'seco' }); llora('ep', M('e') + .3, M('f'));
const G = esc('f', 'azul'); escena(G, M('f'), M('h')); corte(M('f'), 'latigo', G); fondoRayos(G, M('f'), M('h'), 510, 800, .12); titular(G, 'tg', '15 minutos|<b>y sabes:</b>', 250, M('f') + .05, null, { tam: 108 }); pjc(G, 'mk', { w: 400, cx: 510, piso: 1215 }); cara('mk', M('f'), { ojos: 'normal', boca: 'feliz' }); TL.from('#mk', { y: 700, duration: .35, ease: 'back.out(1.4)' }, M('f') + .15).to('#mk', { scale: 0, duration: .18, ease: 'power2.in', transformOrigin: '50% 90%' }, P(5, 7) - .02); salta('mk', P(5, 2), 45, .35); rotulo(G, 'rr', 'Por remoto', 60, 640, P(5, 2) - .05, P(5, 7), { rot: -4, cls: 'n' }); rotulo(G, 'rp', 'o en persona', 420, 760, P(5, 4) - .05, P(5, 7), { rot: 4 });
[['Qué le pasa', 10], ['Cuánto cuesta', 12], ['Si vale la pena', 15]].forEach(([x, k], i) => { $(G).insertAdjacentHTML('beforeend', `<div class="chq" id="ch${i}" style="top:${560 + i * 190}px"><i>${CHECK}</i>${x}</div>`); aparece('#ch' + i, P(5, k) - .08, { son: 'bien' }); }); TL.to('#ch0,#ch1', { opacity: .45, duration: .2 }, M('g')).to('#ch2', { scale: 1.06, duration: .25, ease: 'back.out(3)' }, M('g')); rotulo(G, 'rg', 'Y si no vale, también te lo decimos', 20, 1150, P(6, 6), null, { rot: -2, cls: 'am' }); $('#rg').style.fontSize = '56px';
const h1 = P(7, 3) - .04, H = plano('h', 'fuegos', M('h'), h1, { corte: 'destello', zoom: [1.0, 1.15] }); titular(H, 'th', 'Sobreviviste|<b>a enero</b>', 300, M('h') + .03, null, { tam: 126 }); S('cohete', M('h'), 1); S('confeti', M('h') + .1, 1); confeti(M('h') + .1, 510, 800, 40);
cierre3({ t0: h1, titulo: 'Diagnóstico <span class="hl">gratis</span>', tam: 144, sub: 'Por remoto o en persona · Cuenca', corte: 'zoom' }); habla('czp', 8, 8, 'triste'); cara('czp', F(8), { ojos: 'normal', cejas: -18 }); mira('czp', F(8), 0, -12);
subs3({ porFrase: { 0: { y: 1320 }, 2: { y: 1290 }, 5: { y: 1290 }, 6: { y: 1290 }, 7: { y: 1190 }, 8: { y: 1190 } } });
