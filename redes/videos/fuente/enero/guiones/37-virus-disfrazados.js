//== clips
payaso = coverr-clown-walking-down-the-street-7775 desde=2.4 dur=1.4 foco=84>76 nitidez=2.2
general = coverr-ancient-roman-general-in-deep-thought desde=.4 dur=1.2 foco=33
armadura = coverr-futuristic-knight-in-snowy-tunnel desde=1.6 dur=1.2 foco=84>78
rey = coverr-majestic-king-in-candlelit-chamber desde=.6 dur=1.2 foco=54 focoy=100 acerca=1.1
craneo = coverr-man-with-halloween-makeup-screaming-7509 desde=2.9 dur=2.4 foco=62
luces = coverr-man-dancing-in-a-lit-up-costume-4837 desde=6 dur=3 foco=52 acerca=1.7 focoy=66
mira = coverr-person-in-bed-on-their-iphone-3025 desde=2 dur=6 foco=100 modo=cuadro
//== css
.pag{position:absolute;left:40px;right:100px;top:300px;height:880px;border-radius:34px;background:#F4F7FF;border:8px solid #0E1A33;z-index:12;overflow:hidden;box-shadow:0 24px 54px rgba(8,14,30,.45)}
.pag__b{height:92px;background:#DCE6FB;display:flex;align-items:center;gap:16px;padding:0 26px;font:600 34px/1 "Poppins",sans-serif;color:#3A4764}.pag__b i{width:28px;height:28px;border-radius:50%;background:#FF4D4D}.pag__b i+i{background:#FFD23F}.pag__b i+i+i{background:#1768F8}
.bt{position:absolute;display:grid;place-items:center;text-align:center;font-family:"Baloo 2",sans-serif;font-weight:800;color:#fff;border-radius:30px}
.cta3{position:absolute;right:120px;top:210px;width:170px;height:170px;border-radius:50%;background:#0E1A33;border:10px solid #fff;color:#FF8A00;display:grid;place-items:center;font:800 120px/1 "Baloo 2",sans-serif;padding-top:18px;z-index:40}
.arch{position:absolute;left:60px;right:120px;top:560px;border-radius:40px;background:#fff;border:8px solid #0E1A33;z-index:14;padding:40px;display:flex;gap:34px;align-items:center;box-shadow:0 24px 54px rgba(8,14,30,.45)}
.arch__i{flex:none;width:170px;height:210px;border-radius:20px;background:#FF4D4D;color:#fff;display:grid;place-items:center;font:800 64px/1 "Baloo 2",sans-serif;padding-top:14px}
.arch b{display:block;font:700 45px/1.2 "Poppins",sans-serif;color:#0E1A33;white-space:nowrap}.arch span.x{display:inline-block;border-radius:12px;padding:0 8px}.arch small{font:500 38px/1.3 "Poppins",sans-serif;color:#5B6B8C}
//== voz
!vel=1.24 pausa=0.08
@a
Hoy en Cuenca todos se disfrazan.
@b
Los virus también. | pausa=0.25
@c
Este se disfrazó de botón de Descargar.
@d
De estos tres, solo uno es de verdad. Tienes tres segundos. | pausa=2.7
@e
El gigante, anuncio. El que parpadea, anuncio. Aquí, el bueno era el chiquito y feo.
@f
Pero no siempre: mejor baja todo de la página oficial.
@g
Este se disfrazó de paquete: su envío está retenido, pague un dólar.
@h
Y este, de factura. Mira el nombre completo antes de abrirlo: termina en punto exe. || Y este, de factura. Mira el nombre completo antes de abrirlo: termina en punto e equis e.
@i
Eso no es una factura. Es un programa. | pausa=0.2
@j
[L] Yo también me disfracé... ¡de laptop rápida! | pausa=0.25
@k
Si ya le abriste la puerta a uno, escríbenos: te decimos el precio antes de tocar nada.
//== guion
montarV({ cola: 1.0 }); pista('jazz', { desde: 14 });
const hb = M('b') - .03, pa = [0, hb * .42, hb * .62, hb * .81, hb]; ['payaso', 'general', 'armadura', 'rey'].forEach((k, i) => { plano('a' + i, k, pa[i], pa[i + 1], { corte: 'seco', velo: .22, zoom: [1.02, 1.12] }); if (i) S('golpe', pa[i], .7); }); titular('#peg', 'ta', 'Hoy en Cuenca|<b>todos se disfrazan</b>', 240, 0, hb, { tam: 94 });
const B = plano('b', 'craneo', M('b') - .03, M('c'), { corte: 'falla', zoom: [1.0, 1.35], velo: .2 }); titular(B, 'tb', 'Los virus|<u>TAMBIÉN</u>', 300, M('b'), null, { tam: 124 }); S('trueno', M('b'), 1); sacudir(M('b'), 26, .5);
const C = esc('c', 'azul'); escena(C, M('c'), M('g')); corte(M('c'), 'latigo', C); fondoRayos(C, M('c'), M('g'), 510, 800, .1);
$(C).insertAdjacentHTML('beforeend', `<div class="pag" id="pg"><div class="pag__b"><i></i><i></i><i></i>&nbsp; programas-gratis</div>
<div class="bt" id="b1" style="left:50px;top:140px;width:820px;height:290px;background:#FF8A00;color:#0E1A33;font-size:118px;line-height:.95;padding-top:20px;border:8px solid #0E1A33">⬇ DESCARGAR<br><span style="font-size:56px">¡AHORA! 100 % GRATIS</span></div>
<div class="bt" id="b2" style="left:50px;top:470px;width:600px;height:190px;background:#FF4D4D;font-size:78px;white-space:nowrap;padding-top:14px;border:8px solid #0E1A33">¡DESCARGA YA!</div>
<div class="bt" id="b3" style="left:520px;top:770px;width:360px;height:56px;white-space:nowrap;color:#1768F8;font:500 32px/1 Poppins,sans-serif;text-decoration:underline">descargar (32 MB)</div></div>`);
aparece('#pg', M('c') + .05, { son: 'soplo' }); late('#b1', M('c') + .4, M('g'), 1.03); for (let t = M('c') + .6; t < M('g') - .3; t += .3) TL.set('#b2', { opacity: .35 }, t).set('#b2', { opacity: 1 }, t + .15);
titular(C, 'td', '¿Cuál es el <b>de verdad?</b>', 1210, M('d') + .05, P(4, 0) - .05, { tam: 84 });
const t3 = Ff(3) + .12; $(C).insertAdjacentHTML('beforeend', '<div class="cta3" id="c3"><span>3</span></div>'); gsap.set('#c3', { autoAlpha: 0 }); TL.set('#c3', { autoAlpha: 1 }, t3).set('#c3', { autoAlpha: 0 }, t3 + 2.5); [3, 2, 1].forEach((n, i) => { TL.set('#c3 span', { textContent: n }, t3 + i * .83).fromTo('#c3', { scale: 1.5 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false }, t3 + i * .83); S('tic', t3 + i * .83, 1.6); S('toc', t3 + i * .83 + .41, 1.2); });
estampaEn('#pg', 'x1', 'ANUNCIO', 200, 210, 'r', 130); estampa('#x1', P(4, 2)); estampaEn('#pg', 'x2', 'ANUNCIO', 90, 510, 'r', 96); estampa('#x2', P(4, 6)); S('error', P(4, 2), .7); S('error', P(4, 6), .7);
TL.to('#b3', { scale: 1.7, x: -130, y: -22, background: '#fff', boxShadow: '0 0 0 8px #1768F8', borderRadius: 14, duration: .3, ease: 'back.out(2)' }, P(4, 10)); S('campana', P(4, 10), 1); titular(C, 'tf', 'Más seguro:|<b>la página oficial</b>', 1205, M('f') + .3, null, { tam: 78 });
const G = esc('g', 'azul'); escena(G, M('g'), M('h')); corte(M('g'), 'cortina', G); fondoRayos(G, M('g'), M('h'), 510, 800, .12); tarjetaV(G, 'gv', 'mira', M('g'), M('h'), { y: 380, w: 860, h: 860 }); notif('n1', { titulo: 'Correos', texto: 'Su envío está retenido. Pague $1 aquí: bit-envio.xyz', color: '#FF8A00', icono: '!' }, P(6, 5) - .1, M('h') - .02, 300); rotulo(G, 'rg', 'Falso', 380, 640, P(6, 9), null, { rot: -8, cls: 'r' }); S('error', P(6, 9), .8);
const H = esc('h', 'marino'); escena(H, M('h'), M('j')); corte(M('h'), 'latigo', H); fondoRayos(H, M('h'), M('j'), 510, 800, .12);
$(H).insertAdjacentHTML('beforeend', '<div class="arch" id="ar"><div class="arch__i">PDF</div><div><b>Factura_enero.pdf<span class="x" id="xe">.exe</span></b><small>1 archivo adjunto · 2,4 MB</small></div></div>'); aparece('#ar', M('h') + .05, { son: 'pop' });
TL.to('#ar', { scale: 1.06, duration: 1.6, ease: 'none' }, M('h') + .5); TL.to('#xe', { background: '#FF4D4D', color: '#fff', scale: 1.35, x: 28, duration: .25, ease: 'back.out(3)' }, P(7, 12)); S('alarma', P(7, 12), .6); sacudir(P(7, 12), 14, .35);
raton(H, 'rh', 940, 1500, 560, 760, P(7, 9), { d: .9 }); TL.to('#rh', { x: 330, y: 420, duration: .35, ease: 'power3.out' }, P(7, 12) + .1); rotulo(H, 'rh2', '¡No le des clic!', 190, 870, P(7, 12) + .15, M('i'), { rot: -5, cls: 'r' });
obj(H, 'virus', 'vi', 300, 250, 420); TL.from('#vi', { scale: 0, rotation: -120, duration: .4, ease: 'back.out(1.6)' }, P(8, 6)); S('zip', P(8, 6), 1); TL.to('#ar .arch__i', { background: '#0E1A33', duration: .1 }, P(8, 6)).set('#ar .arch__i', { textContent: 'EXE' }, P(8, 6)); titular(H, 'th', 'No es factura:|<u>es un programa</u>', 900, M('i') + .05, null, { tam: 86 });
solo('j', M('j'), M('k'), { fondo: 'naranja', ojos: 'normal', boca: 'feliz', frases: [9, 9], acc: ['capa', 'corona'], corte: 'zoom' }); salta('jp', P(9, 6), 100, .45); lineasVel('#j', P(9, 5), M('k'));
cierre3({ t0: M('k'), titulo: '¿Se te metió <span class="hl">uno?</span>', tam: 132, sub: 'Se cotiza antes. Si no aceptas, no pagas.' });
subs3({ porFrase: { 2: { y: 1300 }, 6: { y: 1300 }, 3: { y: 1360 }, 4: { y: 1300 }, 5: { y: 1430 }, 9: { cls: 'az' }, 10: { y: 1190 } } });
