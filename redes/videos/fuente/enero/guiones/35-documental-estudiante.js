//== clips
capi = ia:249 desde=0 dur=3.4 foco=62>76 vel=.55
pereza = ia:60 desde=2 dur=5.6 foco=26>30
leon = ia:397 desde=0 dur=5 foco=50
corre = coverr-man-running-with-a-dog-on-a-mountain-4541 desde=13.6 dur=4.4 foco=60
caracol = coverr-snail-moving-on-towel-5845 desde=1 dur=3 acerca=2 foco=50 focoy=88
hielo = ia:10 desde=0 dur=3.2 foco=50
lobo = ia:22 desde=0 dur=4 foco=58 acerca=1.1
capi2 = ia:248 desde=0 dur=4 foco=50
//== voz
!vel=1.12 pausa=0.14
@a
[G] El estudiante cuencano, en su hábitat natural.
@b
[G] Lleva días sin abrir un cuaderno. No tiene miedo. No tiene apuro.
@c
[G] Pero algo se mueve entre la hierba... | pausa=0.3
@d
[G] Es un deber. Y es para mañana. | pausa=0.2
@e
[G] La presa corre hacia su laptop. La prende. | vel=1.25
@f
[G] Espera... | pausa=0.5
@g
[G] Sigue esperando... | pausa=0.4
@h
[G] Y entonces, aparece la bestia más temida de todas.
@i
[G] Actualizando Windows. No apague el equipo. | pausa=0.35
@j
[G] Qué cruel es la naturaleza. | pausa=0.3
@k
Que no te agarre así en los exámenes finales. | vel=1.22
@l
Chuta Estudiante: Windows limpio, Office con la cuenta de tu U, y un programa de tu carrera. Veintidós dólares. | vel=1.22
//== guion
montarV({ cola: 1.1 }); pista('selva', { desde: 20 });
const A = plano('a', 'capi', 0, M('b'), { velo: .3, zoom: [1.0, 1.1] }); cintillo(A, 'ca', 'Estudiante cuencano', 'Homo mañanalohago', 960, .15); titular(A, 'ta', 'Documental|<b>salvaje</b>', 300, 0, null, { tam: 100 });
const B = plano('b', 'pereza', M('b'), M('c'), { corte: 'seco' }); rotulo(B, 'rb1', 'Miedo: 0 %', 120, 420, P(1, 6), null, { rot: -5 }); rotulo(B, 'rb2', 'Apuro: 0 %', 480, 560, P(1, 9), null, { rot: 4, cls: 'n' });
const C = plano('c', 'leon', M('c'), M('e'), { corte: 'seco', zoom: [1.0, 1.35], filtro: 'brightness(.8)' }); S('trueno', M('c') + .3, .8); S('latido', M('c') + .9, 1.4); S('latido', M('c') + 1.6, 1.6);
titular(C, 'tc', 'DEBER de 40 páginas|<u>para MAÑANA</u>', 320, M('d') + .05, null, { tam: 92 }); sacudir(M('d') + .1, 22, .5); S('golpe', M('d') + .1, 1.4);
const E = plano('e', 'corre', M('e'), M('f'), { corte: 'latigo' }); S('paso', M('e') + .3, 1); S('paso', M('e') + .6, 1); S('paso', M('e') + .9, 1);
const G = plano('f', 'caracol', M('f'), M('g'), { corte: 'seco', zoom: [1.0, 1.04] }); rotulo(G, 'rf', 'La laptop, prendiendo', 170, 430, M('f') + .1, null, { rot: -3 }); S('tic', M('f') + .4, 1); S('toc', M('f') + .9, 1);
const H = plano('g', 'hielo', M('g'), M('h'), { corte: 'seco', zoom: [1.0, 1.03] }); rotulo(H, 'rg', '3 glaciaciones después', 110, 430, M('g') + .1, null, { rot: -3, cls: 'n' }); S('tic', M('g') + .4, 1); S('toc', M('g') + .9, 1);
const L = plano('h', 'lobo', M('h'), M('i') - .02, { corte: 'seco', zoom: [1.0, 1.5], filtro: 'brightness(.62) saturate(.7)' }); S('trueno', M('h') + .2, 1); [0, .6, 1.2, 1.7].forEach(d => S('latido', M('h') + .3 + d, 1.5));
pantallaWin('i', M('i') - .02, M('j'), 'actualiza', { de: 3 }); sacudir(M('i'), 26, .5); S('sirena', M('i'), .35);
const J = plano('j', 'capi2', M('j'), M('k'), { corte: 'seco', zoom: [1.02, 1.12], filtro: 'saturate(.75) brightness(.85)' }); cintillo(J, 'cj', 'Fin del documental', 'Lagrimus universitarius', 960, M('j') + .15);
solo('k', M('k'), M('l'), { fondo: 'naranja', ojos: 'feliz', boca: 'feliz', acc: 'birrete', piso: 1180, w: 700 }); titular('#k', 'tk', 'Exámenes|<em>finales</em>', 235, M('k') + .1, null, { tam: 116 });
cierrePrecio({ t0: M('l'), tv: P(11, 17), nombre: 'Chuta Estudiante', valor: '$22', nota: 'Windows limpio · Office con la cuenta<br>de tu U (o alternativa gratis)<br>1 programa de tu carrera', normal: '$28', acc: 'birrete' });
subs3({ y: 1240, porFrase: { 10: { cls: 'az' }, 11: { y: 1275 } } });
