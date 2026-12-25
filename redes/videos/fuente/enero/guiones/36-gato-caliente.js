//== clips
gato = ia:259 desde=0 dur=3 foco=50
brasas = ia:14 desde=2 dur=2.4 foco=52
forja = ia:30 desde=0 dur=2.6 foco=52
gato2 = ia:259 desde=5.2 dur=2.6 foco=50 acerca=1.3 focoy=40
cama = coverr-using-laptop-in-bed-617 desde=4 dur=5.6 foco=50
cama2 = coverr-video-calling-in-bed-3825 desde=2.6 dur=3 foco=36
sombra = ia:298 desde=0 dur=3 foco=30>44 acerca=1.36 vel=.6
mesa = coverr-opening-a-laptop-6417 desde=1.5 dur=4 foco=66
gatito = ia:266 desde=5.6 dur=2.4 foco=50
gatito2 = ia:266 desde=1.6 dur=5 foco=56
//== voz
!vel=1.24 pausa=0.08
@a
Si tu gato duerme sobre tu laptop, no es amor. | pausa=0.22
@b
Es calor. | pausa=0.2
@c
Tu compu está hecha una plancha, y el gato se enteró antes que tú.
@d
¿Por qué se calienta? Porque la pones en la cama, y la cobija le tapa la nariz.
@e
[L] ¡No... puedo... respirar! | pausa=0.2
@f
Y a veces, porque hay un programa trabajando a escondidas.
@g
Búscalo: Control, Shift, Escape. Toca donde dice CPU, y el primero de la lista es el sospechoso. || Búscalo: Control, Shift, Escape. Toca donde dice ce pe u, y el primero de la lista es el sospechoso.
@h
¿Es un programa tuyo? Guarda tu trabajo y ciérralo.
@i
¿Es de Windows, o no lo conoces? No lo toques: pregúntanos.
@j
Y ponla en una mesa dura, que respire.
@k
Perdón, michi. | pausa=0.25
@l
¿Y el tuyo, dónde duerme?
//== guion
montarV({ cola: 1.3 }); pista('gypsy', { desde: 0 });
const A = plano('a', 'gato', 0, M('b'), { velo: .25, zoom: [1.0, 1.16] }); titular(A, 'ta', 'Tu gato duerme|en tu laptop...', 300, 0, null, { tam: 104 }); titular(A, 'ta2', '<u>NO es amor</u>', 570, P(0, 7), null, { tam: 118 }); S('golpe', P(0, 7), 1);
const B = plano('b', 'brasas', M('b'), M('c'), { corte: 'destello', zoom: [1.05, 1.3] }); titular(B, 'tb', '<b>ES CALOR</b>', 360, M('b') + .02, null, { tam: 170 }); S('alarma', M('b'), .5); sacudir(M('b'), 18, .4);
const C = plano('c', 'forja', M('c'), P(2, 7) - .04, { corte: 'seco' }); chispas(M('c') + .5, 540, 900, 14); rotulo(C, 'rc', 'Tu laptop ahorita', 160, 420, M('c') + .15, null, { rot: -5, cls: 'n' });
const C2 = plano('c2', 'gato2', P(2, 7) - .04, M('d'), { corte: 'zoom', zoom: [1.0, 1.12] });
const D = plano('d', 'cama', M('d'), P(3, 9) - .05, { corte: 'latigo' }); const D2 = plano('d2', 'cama2', P(3, 9) - .05, M('e'), { corte: 'seco', zoom: [1.35, 1.6], origen: '22% 78%', filtro: 'brightness(1.55)' }); rotulo(D2, 'rd', 'La nariz, tapada', 120, 560, P(3, 10), null, { rot: -4, cls: 'r' });
solo('e', M('e'), M('f'), { fondo: 'naranja', ojos: 'x', boca: 'dientes', frases: [4, 4], tiembla: 9, w: 900 }); fuego('ep', M('e') + .1, M('f'));
const FF = plano('f', 'sombra', M('f'), M('g'), { corte: 'falla' }); rotulo(FF, 'rf', 'Programa misterioso', 130, 430, M('f') + .5, null, { rot: -4 });
const G = esc('g', 'azul'); escena(G, M('g'), M('j')); corte(M('g'), 'latigo', G); fondoRayos(G, M('g'), M('j'), 510, 800, .1);
atajo(G, 'tk6', ['Ctrl', 'Shift', 'Esc'], 520, [P(6, 1), P(6, 2), P(6, 3)]); TL.to('#tk6', { autoAlpha: 0, scale: .5, duration: .2 }, P(6, 4) - .1);
tareas(G, 'tm', { y: 330, t0: P(6, 4) - .05, pestanas: ['Procesos', 'Rendimiento', 'Inicio'], activa: 0, cab: ['Nombre', 'CPU', 'Memoria'], filas: [['Explorador', '2 %', '90 MB'], ['Correo', '3 %', '210 MB'], ['Navegador', '71 %', '4 GB'], ['Antivirus', '4 %', '180 MB']] });
raton(G, 'rt', 900, 1200, 640, 540, P(6, 7), { d: .5 }); TL.to('#tm-c1', { background: '#FF8A00', color: '#0E1A33', duration: .1 }, P(6, 7));
const tO = P(6, 7) + .3; subeFila('tm', 2, tO); TL.to('#tm-f2', { background: '#FF4D4D', duration: .2 }, tO + .4); rotulo(G, 'rs', 'Sospechoso', 540, 1090, P(6, 14), M('h'), { rot: -6, cls: 'r' }); S('alarma', P(6, 14), .4);
TL.set('#rt', { autoAlpha: 0 }, M('h') - .1); titular(G, 'th', '¿Es tuyo?|<b>Guarda y ciérralo</b>', 1080, M('h'), M('i') - .02, { tam: 82 }); titular(G, 'ti', '¿Es de Windows?|<u>No lo toques</u>', 1080, M('i'), null, { tam: 82 });
const J = plano('j', 'mesa', M('j'), M('k'), { corte: 'cortina' }); rotulo(J, 'rj', 'Mesa dura', 330, 430, P(9, 5), null, { rot: -4, cls: 'n' });
const K = plano('k', 'gatito', M('k'), M('l'), { corte: 'seco' });
const L = plano('l', 'gatito2', M('l'), window.__dur, { corte: 'seco', zoom: [1.0, 1.12] }); titular(L, 'tl', '¿Y el tuyo,|<b>dónde duerme?</b>', 300, M('l') + .02, null, { tam: 112 }); pieWA(L, M('l') + .7, 1430, '¿Sigue hirviendo? Diagnóstico gratis');
subs3({ porFrase: { 4: { cls: 'az', y: 1370 }, 6: { y: 1330 }, 7: { y: 1370 }, 8: { y: 1370 }, 11: { y: 1130 } } });
