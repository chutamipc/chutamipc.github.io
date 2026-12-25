//== clips
bolsa = coverr-putting-trash-in-garbage-bag-990 desde=0 dur=3 foco=58
basura = coverr-cleaning-garbage-on-a-construction-site-6057 desde=.5 dur=3 foco=50 acerca=1.1
jam = coverr-rush-hour-traffic-5496 desde=2 dur=7 foco=55
//== voz
!vel=1.24 pausa=0.08
@a
Tu laptop no está vieja. Está llena. | pausa=0.2
@b
Esta es tu carpeta de Descargas.
@c
Memes de 2019. El instalador del instalador. Y la planilla de la luz... quince veces. || Memes de dos mil diecinueve. El instalador del instalador. Y la planilla de la luz... quince veces.
@d
[L] ¡No es grasa! ¡Es retención de archivos! | pausa=0.25
@e
Haz la prueba: abre el Explorador, la carpetita amarilla, y entra en Este equipo.
@f
Si la barra del disco C está roja, está casi lleno.
@g
Y sin espacio, Windows no tiene dónde trabajar: se pone lento, y hasta las actualizaciones fallan.
@h
Empieza por Descargas, y mira bien antes de borrar.
@i
¿Te da miedo? Entramos nosotros. Disco a Dieta: doce dólares. Y nada tuyo se borra sin tu permiso.
//== css
.fic{position:absolute;z-index:12;display:flex;align-items:center;gap:20px;background:#fff;border:7px solid #0E1A33;border-radius:26px;padding:22px 30px 18px;font:700 46px/1 "Poppins",sans-serif;color:#0E1A33;white-space:nowrap;box-shadow:0 14px 30px rgba(8,14,30,.4)}
.fic i{width:52px;height:62px;border-radius:10px;background:#1768F8;flex:none}
.ex{position:absolute;left:44px;right:104px;top:310px;z-index:14;border-radius:34px;background:#fff;border:8px solid #0E1A33;overflow:hidden;color:#0E1A33;box-shadow:0 24px 54px rgba(8,14,30,.45);font-family:"Poppins",sans-serif}
.ex__b{background:#DCE6FB;padding:28px 34px 24px;font:700 42px/1 "Poppins",sans-serif}
.ex__d{padding:50px 44px 54px}
.ex__d h5{margin:0 0 24px;font:800 76px/1 "Baloo 2",sans-serif}
.ex__r{height:84px;border-radius:18px;background:#DCE6FB;border:6px solid #0E1A33;overflow:hidden}
.ex__r i{display:block;height:100%;width:0;background:#1768F8}
.ex__d p{margin:22px 0 0;font:600 44px/1.2 "Poppins",sans-serif;color:#3A4764}
//== guion
montarV({ cola: 1.1 }); pista('latina', { desde: 30 });
const A = plano('a', 'bolsa', 0, M('b'), { velo: .3, zoom: [1.0, 1.12] }); titular(A, 'ta', 'Tu laptop|NO está vieja', 290, 0, null, { tam: 108 }); titular(A, 'ta2', '<b>ESTÁ LLENA</b>', 585, P(0, 5) - .05, null, { tam: 130 }); S('golpe', P(0, 5), 1.3); sacudir(P(0, 5), 18, .4);
const B = plano('b', 'basura', M('b'), M('c'), { corte: 'latigo', filtro: 'brightness(1.35)' }); rotulo(B, 'rb', 'Tu carpeta Descargas', 90, 330, M('b') + .1, null, { rot: -4, cls: 'n' });
const C = esc('c', 'azul'); escena(C, M('c'), M('d')); corte(M('c'), 'zoom', C); fondoRayos(C, M('c'), M('d'), 510, 800, .12);
const L = [['meme_2019.jpg', 0], ['meme_2019 (2).jpg', .25], ['meme_2019 (3).jpg', .5], ['instalador.exe', P(2, 4) - P(2, 0)], ['instalador_del_instalador.exe', P(2, 6) - P(2, 0)]]; const tl = P(2, 9);
L.forEach(([x, d], i) => { $(C).insertAdjacentHTML('beforeend', `<div class="fic" id="fc${i}" style="left:${60 + (i % 2) * 90}px;top:${300 + i * 118}px"><i style="background:${i > 2 ? '#FF4D4D' : '#1768F8'}"></i>${x}</div>`); const q = '#fc' + i, t = P(2, 0) + d; gsap.set(q, { autoAlpha: 0, rotation: R(-5, 5) }); TL.set(q, { autoAlpha: 1 }, t).from(q, { y: -700, duration: .3, ease: 'bounce.out', immediateRender: false }, t); S('caja', t + .16, .8); });
for (let i = 1; i <= 15; i++) { const t = tl + (i - 1) * .1, q = 'pl' + i; $(C).insertAdjacentHTML('beforeend', `<div class="fic" id="${q}" style="left:${70 + (i % 3) * 46}px;top:${300 + i * 56}px;z-index:${20 + i}"><i style="background:#FF8A00"></i>planilla_luz${i > 1 ? ' (' + i + ')' : ''}.pdf</div>`); gsap.set('#' + q, { autoAlpha: 0, rotation: R(-4, 4) }); TL.set('#' + q, { autoAlpha: 1 }, t).from('#' + q, { scale: 1.6, duration: .14, ease: 'power3.in', immediateRender: false }, t); S('pop', t, .7); } sacudir(tl + .2, 8, 1.2);
solo('d', M('d'), M('e'), { fondo: 'naranja', ojos: 'normal', boca: 'dientes', frases: [3, 3], cejas: 12, w: 760, piso: 1120 }); TL.to('#dp-w', { scaleX: 1.34, duration: .5, ease: 'back.out(3)' }, M('d') + .15).to('#dp-w', { scaleX: 1.42, duration: .16, yoyo: true, repeat: 9, ease: 'sine.inOut' }, M('d') + .7); S('desinfla', M('d') + .15, 1);
const E = esc('e', 'azul'); escena(E, M('e'), M('g')); corte(M('e'), 'latigo', E); fondoRayos(E, M('e'), M('g'), 510, 800, .1); obj(E, 'carpeta', 'cp1', 330, 420, 380); aparece('#cp1', M('e') + .2, { son: 'pop' }); raton(E, 're', 960, 1300, 520, 620, P(4, 11), { d: .5 }); TL.to('#cp1', { scale: 2.4, opacity: 0, duration: .25 }, P(4, 11) + .06).set('#re', { autoAlpha: 0 }, P(4, 11) + .4);
$(E).insertAdjacentHTML('beforeend', '<div class="ex" id="ex"><div class="ex__b">Este equipo</div><div class="ex__d"><h5>Disco local (C:)</h5><div class="ex__r"><i id="exr"></i></div><p id="exp">9 GB libres de 237 GB</p></div></div>'); aparece('#ex', P(4, 11) + .2, { son: 'soplo' }); TL.to('#exr', { width: '96%', duration: 1.1, ease: 'power2.inOut' }, P(4, 11) + .5).to('#exr', { background: '#FF4D4D', duration: .15 }, P(5, 7)).to('#ex', { x: 8, duration: .05, yoyo: true, repeat: 7 }, P(5, 7)); S('sube', P(4, 11) + .5, 1); S('alarma', P(5, 7), .6); rotulo(E, 're2', '¡En rojo!', 330, 960, P(5, 7), null, { rot: -5, cls: 'r' });
const G = plano('g', 'jam', M('g'), M('h'), { corte: 'seco', zoom: [1.0, 1.12] }); titular(G, 'tg', 'Sin espacio|<u>todo se traba</u>', 300, M('g') + .1, null, { tam: 104 }); S('bip', M('g') + .8, 1); S('bip', M('g') + 1.1, 1);
const H = solo('h', M('h'), M('i'), { fondo: 'azul', ojos: 'normal', boca: 'feliz', w: 560, cx: 360, piso: 1170 }); obj(H, 'basurero', 'bs', 640, 820, 270); pop('#bs', M('h') + .15); titular(H, 'th', 'Mira bien|<b>antes de borrar</b>', 280, P(7, 4) - .05, null, { tam: 104 }); mira('hp', M('h') + .4, 16, 6);
cierrePrecio({ t0: M('i'), tv: P(8, 8), nombre: 'Disco a Dieta', valor: '$12', nota: 'Recuperamos espacio sin formatear<br>Nada tuyo se borra sin tu permiso', normal: '$15' });
subs3({ porFrase: { 2: { y: 1330 }, 3: { cls: 'az' }, 4: { y: 1290 }, 5: { y: 1290 }, 8: { y: 1275 } } });
