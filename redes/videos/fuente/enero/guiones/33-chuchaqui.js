//== clips
fuego = ia:51 desde=1.5 dur=1.6
agua = coverr-a-woman-behind-a-glass-of-water-2806 desde=2.6 dur=4 foco=40
pista = coverr-temp-yrevgrainy1977disco202505231653-mp4-2416 desde=1 dur=4 foco=50 acerca=1.3
pista2 = coverr-temp-iwx4grainy1977disco202505231653-1-mp4-1736 desde=1 dur=6 foco=50 acerca=1.06
comida = coverr-delicious-party-food-8246 desde=6 dur=4 foco=50
cierra = coverr-typing-on-a-laptop-and-closing-it-9766 desde=12.3 dur=3 foco=5 vel=.8
//== css
.vaso{position:absolute;width:150px}
//== voz
!vel=1.22 pausa=0.08
@a
Tu laptop amaneció chuchaqui. | pausa=0.15
@b
[L] Bajito, por favor... me duele hasta la tecla Enter. | pausa=0.2
@c
Y con razón. Anoche la dejaste prendida toda la farra.
@d
Seis horas de música, treinta y dos pestañas, y un tío gritando: ¡ponme la del año viejo!
@e
[L] ¡Y alguien me usó de mesa! | pausa=0.2
@f
Hoy apágala, ciérrala, y déjala dormir. | pausa=0.2
@g
[L] ¿Y mi encebollado? | pausa=0.25
@h
Feliz año te desea Chuta, Mi PC. || Feliz año, te desea: Chuta, mi pe cé.
@i
Y si el lunes sigue chuchaqui, escríbenos: el diagnóstico es gratis.
//== guion
montarV({ cola: 1.0 }); pista('reggae', { desde: 0 });
const ch = P(0, 3) - .04, A = plano('a0', 'fuego', 0, ch, { velo: .3, zoom: [1.05, 1.2] }); S('cohete', 0, .8); S('trueno', .1, .5);
const B = plano('a1', 'agua', ch, M('b'), { corte: 'seco', velo: .2 }); S('desinfla', ch, 1); S('rebobina', ch - .1, .8);
titular(A, 'ta', 'Tu laptop amaneció', 300, 0, null, { tam: 104 }); titular(B, 'tb', 'Tu laptop amaneció|<b>CHUCHAQUI</b>', 300, 0, null, { tam: 104 }); golpe('#tb .tl.solo', ch + .04);
solo('b', M('b'), M('c'), { fondo: 'marino', ojos: 'espiral', boca: 'onda', frases: [1, 1], acc: ['termometro', 'venda'], corte: 'seco', tiembla: 4, fuerza: .1 });
const C = plano('c', 'pista', M('c'), M('d'), { corte: 'falla' }); rotulo(C, 'rc', 'Anoche, 3 a. m.', 250, 420, M('c') + .3, null, { rot: -5, cls: 'n' });
const t32 = P(3, 4), D = plano('d', 'pista2', M('d'), M('e'), { corte: 'seco', zoom: [1.02, 1.25] }), ts = ['Lista de la farra', 'Cumbias mix 5 h', 'Karaoke', 'Cómo bailar', 'Receta de canelazo', 'Tesis FINAL', 'Memes', 'Karaoke (2)'];
rotulo(D, 'rd', '6 horas de música', 230, 340, P(3, 0) + .1, null, { rot: -4 });
ts.forEach((x, i) => { const q = pestana(D, 'pt' + i, x, 40 + (i % 2) * 400 + R(-20, 20), 500 + i * 82); gsap.set(q, { autoAlpha: 0 }); TL.set(q, { autoAlpha: 1 }, t32 + i * .1); TL.from(q, { y: -500, rotation: R(-25, 25), duration: .32, ease: 'back.out(1.3)' }, t32 + i * .1); S('pop', t32 + i * .1, .5); });
TL.set('#rd', { autoAlpha: 0 }, t32 - .05); const tio = P(3, 9); globo(D, 'gt', '¡PONME LA DEL<br>AÑO VIEJO!', 200, 330, 640); TL.set('#pt0,#pt1,#pt2,#pt3,#pt4,#pt5,#pt6,#pt7,#rd', { autoAlpha: 0 }, tio); dice('#gt', tio); sacudir(tio, 14, .5);
const E = plano('e', 'comida', M('e'), M('f'), { corte: 'zoom' }); pegaHabla('pe', 4, 4, { x: 170, y: 520, w: 700, rot: -7, entra: 'abajo', ojos: 'x', boca: 'dientes', cejas: 14 }, M('e') + .02, M('f'));
const G = plano('f', 'cierra', M('f'), M('g'), { corte: 'cortina' }); titular(G, 'tf', 'Hoy: <b>descanso</b>', 330, M('f') + .15, null, { tam: 116 });
solo('g', M('g'), M('h'), { fondo: 'naranja', ojos: 'normal', boca: 'o', frases: [6, 6], cejas: -12, w: 900 });
cierre3({ t0: M('h'), titulo: '¡Feliz <span class="hl">2027!</span>', sub: 'Diagnóstico gratis · Cuenca y remoto' }); confeti(M('h') + .8, 300, 800, 26); S('fanfarria', M('h') + .05, .8);
subs3({ porFrase: { 6: { cls: 'az' }, 7: { y: 1190 }, 8: { y: 1190 } } });
