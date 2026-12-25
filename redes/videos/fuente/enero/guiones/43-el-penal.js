//== clips
aliens = ia:398 desde=0 dur=2.4 foco=34>44
aliens2 = ia:398 desde=2.4 dur=2.4 foco=46>40 acerca=1.3 focoy=70
ansioso = coverr-a-guy-anxiously-watching-football-1655 desde=5.4 dur=4 foco=58
ansioso2 = coverr-a-guy-anxiously-watching-football-1655 desde=9.6 dur=5 foco=58
coc = ia:142 desde=.2 dur=3 acerca=1.3 focoy=0
jugo = ia:142 desde=7.3 dur=2.4
fans = coverr-cheering-soccer-fans-5833 desde=3 dur=4 foco=56 acerca=1.35
//== voz
!vel=1.24 pausa=0.08
@a
[H] ¡Último minuto! ¡Penal! ¡Toma carrera, va a patear, y...! | vel=1.4 | pausa=0
@b
[A] ¿Todavía bates el jugo a mano? ¡Llegó la Licuadora Turbo Tres Mil! | vel=1.3 | pausa=0.3
@c
¿Ves? Así se siente internet lleno de anuncios.
@d
Quieres leer una noticia, y salta una ventana. La cierras, y sale otra. Y la equis... nunca aparece.
@e
[L] ¡Ya no más, por favor! | pausa=0.2
@f
Chuta Sin Anuncios: tu navegador sin anuncios y más seguro, para leer tranquilo. Tres dólares. | pausa=0.15
@g
[H] ¡Gooool! | vel=.95 | pausa=0.2
@h
Y te lo perdiste... por una licuadora.
//== css
.mar{position:absolute;left:50px;right:110px;top:270px;z-index:31;display:flex;align-items:center;justify-content:space-between;background:#0E1A33;border:7px solid #fff;border-radius:28px;color:#fff;padding:22px 34px 14px;font:800 66px/1 "Baloo 2",sans-serif}
.mar u{text-decoration:none;color:#FF8A00}
.est{position:absolute;z-index:31;width:330px;height:330px;display:grid;place-items:center;text-align:center;font:800 66px/.95 "Baloo 2",sans-serif;color:#0E1A33}
.est svg{position:absolute;inset:0}.est span{position:relative;padding-top:14px}
.salta{position:absolute;right:104px;top:1440px;z-index:33;background:rgba(14,26,51,.88);color:#fff;border-radius:18px;padding:24px 34px 20px;font:700 44px/1 "Poppins",sans-serif}
.not{position:absolute;left:40px;right:100px;top:290px;height:900px;border-radius:34px;background:#fff;border:8px solid #0E1A33;z-index:10;overflow:hidden;box-shadow:0 24px 54px rgba(8,14,30,.45);color:#0E1A33}
.not h3{margin:40px 40px 20px;font:800 78px/1.02 "Baloo 2",sans-serif}
.not p{height:26px;margin:20px 40px;border-radius:13px;background:#DCE6FB}
.pub{position:absolute;z-index:20;border:8px solid #0E1A33;border-radius:28px;display:grid;place-items:center;text-align:center;font:800 80px/1 "Baloo 2",sans-serif;box-shadow:0 20px 44px rgba(8,14,30,.5)}
.pub b{position:absolute;right:14px;top:14px;width:58px;height:58px;border-radius:50%;background:#0E1A33;color:#fff;display:grid;place-items:center;font:800 44px/1 "Poppins",sans-serif}
//== guion
montarV({ cola: 1.5 }); pista('latina', { desde: 12 });
const mb = M('b'), a1 = P(0, 2) - .02, a2 = P(0, 5) - .02; const A = plano('a0', 'aliens', 0, a1, { velo: .3, zoom: [1.0, 1.1] }), A1 = plano('a1', 'ansioso', a1, a2, { corte: 'seco', zoom: [1.05, 1.2] }), A2 = plano('a2', 'aliens2', a2, mb, { corte: 'zoom', zoom: [1.0, 1.4] });
$('#peg').insertAdjacentHTML('beforeend', '<div class="mar" id="mr"><span>FINAL</span><u>90+3</u><span>0 – 0</span></div>'); TL.set('#mr', { autoAlpha: 0 }, mb); titular('#peg', 'ta', '<b>¡ÚLTIMO MINUTO!</b>', 420, 0, mb, { tam: 112 }); for (let t = .1; t < mb - .3; t += .38) S('latido', t, 1.5); S('sube', mb - 1.1, 1.2);
const jb = P(1, 6) - .05, B = plano('b', 'coc', mb, jb, { corte: 'destello', velo: .1, zoom: [1.0, 1.06], filtro: 'saturate(1.5) brightness(1.08)' }), B2 = plano('b2', 'jugo', jb, M('c'), { corte: 'seco', velo: .1, filtro: 'saturate(1.5)' }); S('caja', mb, 1.4); S('fanfarria', mb + .05, 1);
const sol = '<svg viewBox="0 0 200 200"><path d="M100 4l18 26 28-14 6 31 31 5-13 29 26 19-26 19 13 29-31 5-6 31-28-14-18 26-18-26-28 14-6-31-31-5 13-29L4 100l26-19-13-29 31-5 6-31 28 14z" fill="#FFD23F" stroke="#0E1A33" stroke-width="7" stroke-linejoin="round"/></svg>';
$('#peg').insertAdjacentHTML('beforeend', `<div class="est" id="e1" style="left:60px;top:250px">${sol}<span>¡NUEVA!</span></div><div class="est" id="e2" style="left:620px;top:690px">${sol}<span>Solo<br>$99,99</span></div><div class="salta" id="sa">Saltar anuncio en 5</div>`);
gsap.set('#e1,#e2,#sa', { autoAlpha: 0 }); [['#e1', .1], ['#e2', .9]].forEach(([q, d]) => { TL.set(q, { autoAlpha: 1 }, mb + d).from(q, { scale: 0, rotation: -90, duration: .35, ease: 'back.out(2)', immediateRender: false }, mb + d).to(q, { rotation: 14, duration: .4, yoyo: true, repeat: 7, ease: 'sine.inOut' }, mb + d + .35).set(q, { autoAlpha: 0 }, M('c')); S('pop', mb + d, 1.2); });
TL.set('#sa', { autoAlpha: 1 }, mb + .3).set('#sa', { autoAlpha: 0 }, M('c')); [4, 3, 3, 3].forEach((n, i) => TL.set('#sa', { textContent: 'Saltar anuncio en ' + n }, mb + 1.1 + i * .8)); titular('#peg', 'tb', '<u>LICUADORA TURBO 3000</u>', 1080, P(1, 7), M('c'), { tam: 78 });
const C = plano('c', 'ansioso2', M('c'), M('d'), { corte: 'falla', filtro: 'saturate(.6)' }); rotulo(C, 'rc', 'Anuncio 1 de 7', 180, 330, M('c') + .1, null, { rot: -4, cls: 'r' });
const D = esc('d', 'azul'); escena(D, M('d'), M('e')); corte(M('d'), 'latigo', D); fondoRayos(D, M('d'), M('e'), 510, 760, .1); $(D).insertAdjacentHTML('beforeend', '<div class="not" id="nt"><h3>La noticia que querías leer</h3><p></p><p style="right:200px;margin-right:180px"></p><p></p><p style="margin-right:300px"></p><p></p><p></p><p style="margin-right:240px"></p><p></p><p></p></div>'); aparece('#nt', M('d') + .03, { son: 'soplo' });
[['p1', '¡OFERTA!', 120, 520, 640, 420, '#FF8A00', '#0E1A33', P(3, 5)], ['p2', '¡GANASTE!', 200, 640, 700, 400, '#FF4D4D', '#fff', P(3, 11)], ['p3', '¡ESPERA!', 80, 420, 720, 560, '#1768F8', '#fff', P(3, 15)]].forEach(([q, x, l, t, w, h, bg, co, tm]) => { $(D).insertAdjacentHTML('beforeend', `<div class="pub" id="${q}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px;background:${bg};color:${co}">${x}<b>×</b></div>`); gsap.set('#' + q, { autoAlpha: 0 }); TL.set('#' + q, { autoAlpha: 1 }, tm).from('#' + q, { scale: .3, duration: .24, ease: 'back.out(2)', immediateRender: false }, tm); S('pop', tm, 1.2); });
const tc = P(3, 9); raton(D, 'rd', 950, 1400, 690, 560, tc, { d: .5 }); TL.to('#p1', { scale: 0, duration: .15 }, tc + .05); S('clic', tc, 1.4); const tx1 = P(3, 16); TL.to('#rd', { x: 20, y: -100, duration: .4 }, tx1).to('#p3 b', { x: -560, y: 380, duration: .25, ease: 'power3.out' }, tx1 + .32).to('#rd', { x: -520, y: 260, duration: .4 }, tx1 + .6).to('#p3 b', { x: 0, y: 400, duration: .25, ease: 'power3.out' }, tx1 + .92).to('#rd', { x: 40, y: 280, duration: .35 }, tx1 + 1.2).to('#p3 b', { x: -300, y: 60, scale: .4, duration: .25 }, tx1 + 1.45); S('fiu', tx1 + .32, 1); S('fiu', tx1 + .92, 1); S('fiu', tx1 + 1.45, 1);
solo('e', M('e'), M('f'), { fondo: 'naranja', ojos: 'x', boca: 'dientes', frases: [4, 4], llora: true, w: 900, tiembla: 6 });
cierrePrecio({ id: 'cp', t0: M('f'), t1: M('g'), tv: P(5, 13), nombre: 'Chuta Sin Anuncios', valor: '$3', nota: 'Bloqueador en tu navegador,<br>bien configurado' });
const G = plano('g', 'fans', M('g'), M('h'), { corte: 'destello', velo: .25, zoom: [1.0, 1.2] }); titular(G, 'tg', '<b>¡GOOOOL!</b>', 480, M('g'), null, { tam: 168 }); confeti(M('g') + .05, 510, 700, 60); S('confeti', M('g'), 1.4); S('fanfarria', M('g'), 1); sacudir(M('g'), 26, .8);
const H = plano('h', 'ansioso2', M('h'), window.__dur, { corte: 'seco', filtro: 'saturate(.55)', off: 60 }); titular(H, 'th', 'Te lo perdiste…|<u>por una licuadora</u>', 300, M('h') + .05, null, { tam: 96 }); S('desinfla', M('h') + .4, 1.2); pieWA(H, Ff(7) - .2, 1430, 'Chuta Sin Anuncios · $3');
subs3({ porFrase: { 1: { y: 1290 }, 3: { y: 1290 }, 4: { cls: 'az' }, 5: { y: 1275 }, 7: { y: 1130 } } });
