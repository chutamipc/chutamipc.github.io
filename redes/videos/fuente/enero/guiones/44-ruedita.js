//== clips
cielo = coverr-cloudy-sky-2765 desde=0 dur=5 vel=3 foco=50
surf = ia:57 desde=2 dur=2.4 foco=52>58
playa = coverr-a-girl-walking-on-a-beach-and-sitting-down-under-a-straw-umbrella-4415 desde=0 dur=3 foco=12>24
pan = coverr-cutting-homemade-bread-2934 desde=4 dur=2.6 foco=46
cuarto = coverr-store-attendant-in-clothing-warehouse-463 desde=2 dur=4 foco=80 focoy=4 acerca=1.5
agua = coverr-a-woman-behind-a-glass-of-water-2806 desde=.3 dur=5.4 foco=40
//== voz
!vel=1.22 pausa=0.08
@a
Puedes perder dos días y medio al año viendo esta ruedita. | pausa=0.2
@b
Haz la cuenta: diez minutos al día esperando a tu laptop, son sesenta horas al año. | pausa=0.15
@c
En sesenta horas te vas a la playa, te quemas, y regresas.
@d
Aprendes a hacer pan.
@e
O por fin ordenas el cuarto de los cachivaches.
@f
O te quedas aquí... esperando. | pausa=1.7
@g
Tu tiempo vale más que eso. Te la revisamos gratis. | pausa=0.2
@h
[L] Ya mismo... ya mismito...
//== css
.cal{position:absolute;left:60px;right:120px;top:330px;z-index:14;background:#fff;border:9px solid #0E1A33;border-radius:44px;padding:44px 44px 34px;color:#0E1A33;box-shadow:0 24px 54px rgba(8,14,30,.4)}
.cal p{margin:0 0 18px;display:flex;justify-content:space-between;align-items:baseline;font:700 52px/1.2 "Poppins",sans-serif}
.cal p b{font:800 92px/1 "Baloo 2",sans-serif}
.cal .tot{border-top:8px solid #0E1A33;padding-top:28px;margin:18px 0 0}
.cal .tot b{font-size:170px;color:#FF8A00;-webkit-text-stroke:12px #0E1A33;paint-order:stroke fill}
//== guion
montarV({ cola: 1.3 }); pista('lofi', { desde: 0, calla: [[P(5, 4) + .4, M('g') - .1]] });
const A = plano('a', 'cielo', 0, M('b'), { velo: .3, zoom: [1.0, 1.12], filtro: 'brightness(.62) saturate(1.15)' }); ruedita(A, 'r1', 510, 860, 420, 0, M('b'), '#FF8A00'); titular(A, 'ta', '2 días y medio|<u>al año</u>', 280, 0, null, { tam: 122 }); S('tic', .3, 1.4); S('toc', .9, 1.4); S('tic', 1.5, 1.4); S('toc', 2.1, 1.4);
const B = esc('b', 'azul'); escena(B, M('b'), M('c')); corte(M('b'), 'latigo', B); fondoRayos(B, M('b'), M('c'), 510, 760, .1);
$(B).insertAdjacentHTML('beforeend', '<div class="cal" id="ca"><p id="k1">Al día <b>10 min</b></p><p id="k2">Al año <b>× 365</b></p><p class="tot" id="k3">Horas <b id="kn">0</b></p></div>'); aparece('#ca', M('b') + .03, { son: 'soplo' }); pjc(B, 'mb', { w: 310, cx: 510, piso: 1215 }); cara('mb', M('b'), { ojos: 'normal', boca: 'o' }); mira('mb', M('b') + .2, 0, -18); cara('mb', P(1, 11) + .8, { ojos: 'x', boca: 'dientes' }); aparece('#k1', M('b') + .12, { son: 'pop' }); aparece('#k2', P(1, 6), { son: 'pop' }); aparece('#k3', P(1, 11) - .1, { son: 'pop' }); contador('#kn', P(1, 11), 0, 60, .8); S('sube', P(1, 11), 1); S('golpe', P(1, 11) + .82, 1.2); sacudir(P(1, 11) + .82, 14, .3);
const pq = P(2, 7) - .04, C = plano('c', 'surf', M('c'), pq, { corte: 'zoom' }); rotulo(C, 'rc', 'La playa', 330, 330, M('c') + .1, null, { rot: -4, cls: 'n' }); S('soplo', M('c') + .1, 1);
const C2 = plano('c2', 'playa', pq, M('d'), { corte: 'seco' }); rotulo(C2, 'rc2', '…y te regresas', 250, 330, P(2, 10), null, { rot: 4 });
const D = plano('d', 'pan', M('d'), M('e'), { corte: 'latigo' }); rotulo(D, 'rd', 'Pan casero', 290, 330, M('d') + .1, null, { rot: -4, cls: 'n' });
const E = plano('e', 'cuarto', M('e'), M('f'), { corte: 'latigo' }); rotulo(E, 're', 'El cuarto de<br>los cachivaches', 170, 320, M('e') + .1, null, { rot: -3 });
const G = plano('f', 'agua', M('f'), M('g'), { corte: 'seco', zoom: [1.0, 1.12] }); ruedita(G, 'r2', 510, 700, 300, M('f'), M('g')); titular(G, 'tf', 'O te quedas|<u>aquí</u>', 280, M('f') + .05, null, { tam: 112 }); [0, .5, 1.0, 1.5].forEach((d, i) => S(i % 2 ? 'toc' : 'tic', Ff(5) + .15 + d, 1.8));
cierre3({ t0: M('g'), titulo: 'Tu tiempo vale <span class="hl">más</span>', tam: 138, sub: 'Diagnóstico gratis · Cuenca y remoto' }); $('#czp .acc').insertAdjacentHTML('beforeend', '<g id="r3"><rect x="166" y="88" width="368" height="254" rx="12" fill="#0E1A33"/><circle cx="350" cy="215" r="82" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="26"/><path id="r3a" d="M350 133 A82 82 0 0 1 432 215" fill="none" stroke="#FF8A00" stroke-width="26" stroke-linecap="round"/></g>'); gsap.set('#r3', { autoAlpha: 0 }); TL.set('#r3', { autoAlpha: 1 }, F(7)).fromTo('#r3a', { rotation: 0, svgOrigin: '350 215' }, { rotation: 360 * 3, svgOrigin: '350 215', duration: window.__dur - F(7), ease: 'none' }, F(7)); S('pop', F(7), 1); [0, .5, 1, 1.5].forEach((d, i) => S(i % 2 ? 'toc' : 'tic', F(7) + .1 + d, 1.6));
subs3({ porFrase: { 1: { y: 1240 }, 4: { y: 1240 }, 6: { y: 1190 }, 7: { y: 1190 } } });
