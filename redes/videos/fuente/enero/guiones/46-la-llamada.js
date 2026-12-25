//== clips
pasillo = ia:298 desde=0 dur=3.8 foco=30>46 acerca=1.36 vel=.7
cama = coverr-using-laptop-in-bed-617 desde=11 dur=4 foco=52
llama = coverr-emotionally-talking-by-mobile-phone-1445 desde=5 dur=5 foco=46>54
sombra = coverr-a-man-makes-a-phone-call-at-his-home-office-6896 desde=13 dur=5 foco=20 acerca=1.1
manos = coverr-old-man-using-the-trackpad-on-a-laptop-8235 desde=2 dur=6 foco=60
//== voz
!vel=1.2 pausa=0.1
@a
Así te vacían la cuenta del banco, sin romper una sola puerta. | pausa=0.2
@b
Estás tranquila viendo tu novela, y la pantalla grita.
@c
[H] ¡Peligro! Su computadora tiene cinco virus. Llame ya a este número. | vel=1.3 | pausa=0.2
@d
Llamas. Y te contesta alguien amable. Demasiado amable.
@e
[G] Tranquila, señito. Instale este programita, y yo le arreglo. | pausa=0.2
@f
Con ese programita, mueve tu computadora como si estuviera sentado en tu sala. | pausa=0.2
@g
La regla de oro: Microsoft nunca pone un teléfono en un mensaje de error. Nunca.
@h
Si sale un número, es trampa. No llames. Cierra el navegador, y si no te deja, reinicia la compu.
@i
¿Ya le diste acceso? Desconecta el internet, llama a tu banco, cambia tus claves desde otro equipo, y escríbenos.
@j
Tu mami también tiene que saber esto.
//== css
.alerta{position:absolute;left:50px;right:110px;top:330px;z-index:16;background:#fff;border:12px solid #FF4D4D;border-radius:36px;overflow:hidden;color:#0E1A33;box-shadow:0 26px 60px rgba(8,14,30,.6)}
.alerta h4{margin:0;background:#FF4D4D;color:#fff;padding:36px 30px 22px;text-align:center;font:800 104px/1 "Baloo 2",sans-serif}
.alerta p{margin:34px 40px;text-align:center;font:700 54px/1.25 "Poppins",sans-serif}
.alerta b{display:block;margin:0 40px 40px;padding:26px 10px 18px;border-radius:26px;background:#0E1A33;color:#FFD23F;text-align:center;font:800 88px/1 "Baloo 2",sans-serif}
.pasos{position:absolute;left:54px;right:114px;top:300px;z-index:14;display:grid;gap:26px}
.pasos div{display:flex;align-items:center;gap:28px;background:#fff;border:8px solid #0E1A33;border-radius:34px;padding:28px 32px 24px;color:#0E1A33;font:700 52px/1.15 "Poppins",sans-serif}
.pasos i{flex:none;width:92px;height:92px;border-radius:50%;background:#FF8A00;display:grid;place-items:center;font:800 68px/1 "Baloo 2",sans-serif;font-style:normal;padding-top:12px}
.regla{position:absolute;left:60px;right:120px;top:300px;z-index:14;background:#fff;border:10px solid #0E1A33;border-radius:44px;padding:50px 44px 40px;text-align:center;color:#0E1A33;font:800 92px/1.08 "Baloo 2",sans-serif;box-shadow:0 24px 0 rgba(14,26,51,.35)}
.regla small{display:block;font:700 44px/1 "Poppins",sans-serif;color:#1768F8;margin-bottom:26px}
//== guion
montarV({ cola: 1.1 }); pista('tension', { desde: 15 });
const A = plano('a', 'pasillo', 0, M('b'), { velo: .3, zoom: [1.0, 1.16] }); titular(A, 'ta', 'Te vacían la cuenta|<u>sin romper nada</u>', 800, 0, null, { tam: 96 }); S('latido', .2, 1.6); S('latido', 1.0, 1.6); S('latido', 1.8, 1.8); S('paso', 1.4, 1);
const B = plano('b', 'cama', M('b'), M('c'), { corte: 'seco', zoom: [1.0, 1.08] }); rotulo(B, 'rb', 'Viendo la novela', 200, 330, M('b') + .1, P(1, 8), { rot: -4 });
const C = esc('c', 'marino'); $('#c').style.background = '#1B0F10'; escena(C, M('c'), M('d')); corte(M('c'), 'falla', C); $(C).insertAdjacentHTML('beforeend', '<div class="alerta" id="al"><h4>¡PELIGRO!</h4><p>Su computadora tiene<br>5 virus</p><p>Llame YA a soporte:</p><b>0-800-FALSO</b></div>'); aparece('#al', M('c') + .02, { son: false }); sacudir(M('c'), 24, .6); S('sirena', M('c'), 1.1); S('alarma', M('c') + 1.2, .8); for (let t = M('c'); t < M('d') - .3; t += .4) parpadeo(t, 'rgba(255,40,40,.35)', .3); late('#al b', M('c') + .5, M('d'), 1.06);
const D = plano('d', 'llama', M('d'), M('e'), { corte: 'seco' }); rotulo(D, 'rd', 'Demasiado amable', 170, 330, P(3, 6), null, { rot: -4, cls: 'n' });
const E = plano('e', 'sombra', M('e'), M('f'), { corte: 'seco', filtro: 'brightness(.62) saturate(.6)' }); rotulo(E, 're', '«Soporte técnico»', 180, 330, M('e') + .1, null, { rot: -4, cls: 'r' });
const G = plano('f', 'manos', M('f'), M('g'), { corte: 'seco', filtro: 'brightness(1.35)' }); $(G).insertAdjacentHTML('beforeend', '<div class="alerta" id="bk" style="border-color:#1768F8;top:310px"><h4 style="background:#1768F8;font-size:72px">Mi banco</h4><p>Saldo disponible</p><b id="sal" style="color:#fff">$ 640,00</b></div>'); aparece('#bk', M('f') + .1, { son: 'pop' }); raton(G, 'rf', 980, 1300, 560, 660, P(5, 6), { d: 1.1 }); TL.to('#rf', { x: 60, y: 60, duration: .5 }, P(5, 6) + .2); [420, 210, 60, 0].forEach((v, i) => { TL.set('#sal', { textContent: `$ ${v},00` }, P(5, 9) + i * .32); S('desinfla', P(5, 9) + i * .32, .5); }); TL.to('#sal', { background: '#FF4D4D', duration: .1 }, P(5, 9) + .98); rotulo(G, 'rf2', 'Tú no estás tocando nada', 60, 1010, P(5, 2), null, { rot: -3, cls: 'am' });
const H = esc('g', 'azul'); escena(H, M('g'), M('h')); corte(M('g'), 'zoom', H); fondoRayos(H, M('g'), M('h'), 510, 760, .14); $(H).insertAdjacentHTML('beforeend', '<div class="regla" id="rg"><small>LA REGLA DE ORO</small>Microsoft <span style="color:#FF4D4D">nunca</span> pone un teléfono en un mensaje de error</div>'); aparece('#rg', M('g') + .05, { son: 'campana' }); obj(H, 'escudo', 'es', 400, 850, 230); TL.from('#es', { scale: 0, rotation: -40, duration: .4, ease: 'back.out(2)' }, P(6, 5)); TL.to('#rg', { scale: 1.05, duration: .14, yoyo: true, repeat: 1 }, P(6, 14)); S('golpe', P(6, 14), 1.2);
const I = esc('h', 'marino'); escena(I, M('h'), M('i')); corte(M('h'), 'seco', I); fondoRayos(I, M('h'), M('i'), 510, 760, .08); $(I).insertAdjacentHTML('beforeend', '<div class="alerta" id="a2" style="top:300px"><h4>¡PELIGRO!</h4><p>Su computadora tiene<br>5 virus</p><p>Llame YA a soporte:</p><b>0-800-FALSO</b></div>'); estampaEn(I, 'tr', 'TRAMPA', 110, 560, 'r', 160); estampa('#tr', P(7, 5)); rotulo(I, 'rh1', 'No llames', 30, 1120, P(7, 6), null, { rot: -4, cls: 'r' }); rotulo(I, 'rh2', 'Cierra o reinicia', 420, 1130, P(7, 8), null, { rot: 3, cls: 'n' });
const J = esc('i', 'azul'); escena(J, M('i'), M('j')); corte(M('i'), 'latigo', J); fondoRayos(J, M('i'), M('j'), 510, 760, .1); $(J).insertAdjacentHTML('beforeend', '<div class="pasos"><div id="s1"><i>1</i>Desconecta el internet</div><div id="s2"><i>2</i>Llama a tu banco</div><div id="s3"><i>3</i>Cambia tus claves desde otro equipo</div><div id="s4"><i>4</i>Escríbenos: 096 252 9610</div></div>'); TL.from('.pasos', { y: 260, opacity: 0, duration: .3, ease: 'back.out(1.4)' }, M('i') + .02); gsap.set('.pasos div', { opacity: .34 }); [['#s1', 4], ['#s2', 7], ['#s3', 11], ['#s4', 18]].forEach(([q, k]) => { const t = P(8, k) - .08; TL.to(q, { opacity: 1, duration: .1 }, t).fromTo(q, { scale: 1 }, { scale: 1.06, duration: .12, yoyo: true, repeat: 1, immediateRender: false }, t); S('pop', t, 1); });
cierre3({ t0: M('j'), titulo: 'Tu mami <span class="hl">también</span>', tam: 150, sub: 'Soporte de confianza en Cuenca' });
subs3({ porFrase: { 2: { y: 1290 }, 5: { y: 1290 }, 6: { y: 1190 }, 7: { y: 1330 }, 8: { y: 1330 }, 9: { y: 1190 } } });
