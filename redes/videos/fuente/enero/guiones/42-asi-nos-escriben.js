//== clips
cel = coverr-person-in-bed-on-their-iphone-3025 desde=0 dur=13.5 foco=88
lic = ia:142 desde=6.9 dur=2.6
huevo = ia:159 desde=.4 dur=3 foco=58
//== voz
!vel=1.22 pausa=0.1
@a
[H] Buenas, se me borró el internet. | pausa=0.25
@b
Así, tal cual, nos puedes escribir. Nosotros traducimos. | pausa=0.15
@c
[A] La compu suena a licuadora, y ya fríe huevos.
@d
Traducción: ventilador a mil. Algo la tiene trabajando de más.
@e
[H] No toqué nada. Solo le di a todo que sí.
@f
Traducción: se instalaron cuatro cosas que nadie pidió.
@g
[A] Mi hijo le bajó un jueguito. | pausa=0.35
@h
Ay... esa la hablamos en privado. | pausa=0.2
@i
No tienes que saber los nombres. Cuéntalo como te salga.
@j
El diagnóstico es gratis, y nadie te va a regañar.
//== css
.si{position:absolute;left:110px;width:700px;border-radius:34px;background:#fff;border:8px solid #0E1A33;z-index:20;padding:34px 36px 30px;font:700 50px/1.2 "Poppins",sans-serif;color:#0E1A33;box-shadow:0 20px 44px rgba(8,14,30,.5)}
.si b{display:inline-block;margin-top:22px;padding:18px 60px 12px;border-radius:22px;background:#1768F8;color:#fff;font:800 60px/1 "Baloo 2",sans-serif}
.glo{font-size:58px!important}
.glo.yo{background:#CFE0FF!important}
//== guion
montarV({ cola: 1.1 }); pista('alegre', { desde: 12 });
const ini = 0, fc = M('c'), A = plano('a', 'cel', ini, fc, { velo: .25, zoom: [1.08, 1.16], filtro: 'blur(7px) brightness(1.25)' });
chat(A, 'c1', { y: 270, h: 880, titulo: 'Chuta, Mi PC!', sub: 'en línea' }, [{ de: 'el', texto: 'Buenas, se me borró el internet', t: .02 }, { de: 'yo', texto: 'Tranqui: es el ícono del navegador', t: P(1, 1) }, { de: 'yo', texto: 'Ya lo volvemos a poner', t: P(1, 6) }]);
aviso(A, 'Mensajes de ejemplo (dramatización)', 1365); TL.fromTo('#c1g0', { scale: 1.12 }, { scale: 1, duration: .3, ease: 'power3.out' }, 0);
const h0 = P(2, 6) - .05, B = plano('b', 'lic', fc, h0, { corte: 'zoom' }); rotulo(B, 'rb', '«Suena a licuadora»', 90, 330, fc + .08, null, { rot: -4 }); S('aspira', fc, 1.1);
const C = plano('c', 'huevo', h0, M('d'), { corte: 'seco', zoom: [1.0, 1.25] }); rotulo(C, 'rc', '«…y fríe huevos»', 130, 330, h0 + .05, null, { rot: 4, cls: 'n' }); S('chispa', h0, 1);
const D = solo('d', M('d'), M('e'), { fondo: 'azul', ojos: 'x', boca: 'dientes', tiembla: 6, piso: 1180, w: 720 }); titular(D, 'td', 'Traducción:|<b>ventilador a mil</b>', 260, M('d') + .05, null, { tam: 96 });
const E = esc('e', 'marino'); escena(E, M('e'), M('f')); corte(M('e'), 'latigo', E); fondoRayos(E, M('e'), M('f'), 510, 760, .1);
['¿Instalar barra de búsqueda?', '¿Activar «ofertas»?', '¿Agregar limpiador gratis?', '¿Cambiar tu página de inicio?'].forEach((x, i) => { const q = 'si' + i, t = M('e') + .12 + i * .52; $(E).insertAdjacentHTML('beforeend', `<div class="si" id="${q}" style="top:${290 + i * 182}px;left:${80 + (i % 2) * 90}px">${x}<br><b>Sí</b></div>`); aparece('#' + q, t, { son: 'pop' }); TL.to(`#${q} b`, { background: '#FF8A00', scale: .9, duration: .07 }, t + .22); S('clic', t + .22, 1.4); });
raton(E, 're', 900, 1300, 520, 940, M('e') + 1.75, { d: 1.2 });
const G = solo('f', M('f'), M('g'), { fondo: 'azul', ojos: 'espiral', boca: 'onda', piso: 1180, w: 720 }); titular(G, 'tf', 'Traducción:|<b>4 cosas de más</b>', 260, M('f') + .05, null, { tam: 96 });
const H = plano('g', 'cel', M('g'), M('i'), { velo: .25, zoom: [1.12, 1.2], filtro: 'blur(7px) brightness(1.25)', corte: 'zoom', off: 150 });
chat(H, 'c2', { y: 290, h: 780, titulo: 'Chuta, Mi PC!', sub: 'en línea' }, [{ de: 'el', texto: 'Mi hijo le bajó un jueguito', t: M('g') + .05 }, { de: 'yo', texto: '…', t: Ff(6) + .1 }, { de: 'yo', texto: 'Esa la hablamos en privado', t: P(7, 2) }]); aviso(H, 'Mensajes de ejemplo (dramatización)', 1345);
const I = solo('i', M('i'), M('j'), { fondo: 'naranja', ojos: 'feliz', boca: 'feliz', piso: 1180, w: 720 }); titular(I, 'ti', 'Cuéntalo|<em>como te salga</em>', 260, P(8, 7), null, { tam: 112 });
cierre3({ t0: M('j'), titulo: 'Escríbenos <span class="hl">sin pena</span>', tam: 132, sub: 'Diagnóstico gratis · Cuenca y remoto' });
subs3({ porFrase: { 0: { y: 1210 }, 1: { y: 1210 }, 4: { y: 1290 }, 6: { y: 1160 }, 7: { y: 1160 }, 8: { cls: 'az' }, 9: { y: 1190 } } });
