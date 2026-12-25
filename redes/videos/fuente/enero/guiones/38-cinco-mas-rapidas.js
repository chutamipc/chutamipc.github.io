//== clips
auto = ia:354 desde=0 dur=1 foco=34
coh = ia:89 desde=.4 dur=3.4 foco=50
per = ia:60 desde=2.4 dur=4 foco=28
glac = ia:10 desde=0 dur=7.8 foco=50
fila = ia:245 desde=0 dur=3.4 foco=32>40 vel=.75
pana = ia:63 desde=0 dur=3 vel=.42
caja = ia:138 desde=0 dur=4.2 vel=.75
olas = ia:57 desde=2 dur=3 foco=52>58
//== voz
!vel=1.24 pausa=0.08
@a
Cinco cosas más rápidas que tu laptop. La uno duele. | pausa=0.2
@b
Cinco: este perezoso. Por lo menos ya se movió.
@c
Cuatro: un glaciar. Hay unos que avanzan varios metros al día. Tu barra de carga, no.
@d
Tres: la fila del banco en quincena.
@e
Dos: el pana que te dijo: ya estoy saliendo.
@f
Y la uno... tu misma laptop, el día que la compraste. | pausa=0.35
@g
¿Te acuerdas? Volaba. | pausa=0.2
@h
[L] Yo sigo aquí adentro, ¿sabes? | pausa=0.3
@i
Tu PC no está vieja, está descuidada. || Tu pe ce no está vieja, está descuidada.
@j
Chuta Completo: Windows limpio y tus archivos de vuelta, por veinte dólares.
//== guion
montarV({ cola: 1.0 }); pista('funk', { desde: 0 });
const c4 = M('b'), A = esc('a', 'marino'); escena(A, 0, c4); [['auto', 0], ['per', .42], ['coh', .84], ['olas', 1.26], ['pana', 1.68]].forEach((x, i, l) => { const e = plano('m' + i, x[0], x[1], i < l.length - 1 ? l[i + 1][1] : c4, { corte: 'nada', velo: .35 }); if (i) { S('golpe', x[1], .6); TL.fromTo('#zoom', { scale: 1.12 }, { scale: 1, duration: .25, ease: 'power3.out', immediateRender: false }, x[1]); } });
titular('#peg', 'ta', '5 cosas|<b>más rápidas</b>|que tu laptop', 300, 0, c4, { tam: 112 }); titular('#peg', 'ta2', '<u>La n.º 1 duele</u>', 800, P(0, 6), c4, { tam: 100 }); S('desinfla', P(0, 8), .8);
const B = plano('b', 'per', M('b'), M('c'), { corte: 'zoom' }); puesto(B, 'p5', 5, 'Este perezoso', 270, M('b') + .02);
const C = plano('c', 'glac', M('c'), M('d'), { corte: 'latigo' }); puesto(C, 'p4', 4, 'Un glaciar', 270, M('c') + .02); rotulo(C, 'rc', 'varios metros al día', 130, 620, P(2, 6), P(2, 11), { rot: -4 });
$(C).insertAdjacentHTML('beforeend', '<div class="barra-t" id="bt"><i></i><b>Cargando… 3 %</b></div>'); aparece('#bt', P(2, 11), { son: 'pop' }); TL.fromTo('#bt i', { width: '3%' }, { width: '3.6%', duration: 1.5 }, P(2, 11)); S('error', P(2, 15), .7);
const D = plano('d', 'fila', M('d'), M('e'), { corte: 'zoom', filtro: 'blur(5px) brightness(.62)' }); $(D).insertAdjacentHTML('beforeend', '<div class="turn" id="tu"><small>AHORA ATIENDE</small><b id="tun">A-03</b><p>Tu turno: <span>A-187</span></p></div>'); aparece('#tu', M('d') + .25, { son: 'timbre' }); TL.set('#tun', { textContent: 'A-04' }, (M('d') + M('e')) / 2 + .35).fromTo('#tun', { scale: 1.25 }, { scale: 1, duration: .25, ease: 'back.out(3)', immediateRender: false }, (M('d') + M('e')) / 2 + .35); S('timbre', (M('d') + M('e')) / 2 + .35, 1); puesto(D, 'p3', 3, 'La fila del banco<br>en quincena', 270, M('d') + .02);
const E = plano('e', 'pana', M('e'), M('f'), { corte: 'latigo' }); puesto(E, 'p2', 2, 'El pana: «ya estoy<br>saliendo»', 270, M('e') + .02);
const FF = plano('f', 'caja', M('f'), M('g'), { corte: 'falla', filtro: 'sepia(.35) brightness(1.02)' }); puesto(FF, 'p1', 1, 'Tu misma laptop…', 270, P(5, 0)); titular(FF, 'tf', '<b>el día que la compraste</b>', 560, P(5, 5), null, { tam: 80 }); S('magia', P(5, 5), 1);
const G = plano('g', 'coh', M('g'), M('h'), { corte: 'destello', zoom: [1.0, 1.3] }); S('cohete', M('g'), 1.2); sacudir(M('g') + .2, 16, .9); titular(G, 'tg', '¿Te acuerdas?|<b>¡VOLABA!</b>', 330, M('g') + .05, null, { tam: 116 });
solo('h', M('h'), M('i'), { fondo: 'marino', ojos: 'normal', boca: 'triste', frases: [7, 7], cejas: -20, corte: 'seco', fin: 'triste', fuerza: .08 }); llora('hp', M('h') + .5, M('i'));
solo('i', M('i'), M('j'), { fondo: 'azul', ojos: 'normal', boca: 'feliz', piso: 1170, w: 700 }); titular('#i', 'ti', 'No está vieja:|<b>está descuidada</b>', 235, M('i') + .05, null, { tam: 104 }); cara('ip', M('i') + 1.1, { ojos: 'feliz' }); salta('ip', M('i') + 1.1, 120, .5);
cierrePrecio({ t0: M('j'), tv: P(9, 10), nombre: 'Chuta Completo', valor: '$20', nota: 'Respaldo hasta 50 GB<br>Windows limpio con tu licencia<br>Garantía de 7 días', normal: '$25' });
subs3({ y: 1240, ocultar: [], porFrase: { 9: { y: 1275 } } });
//== css
.barra-t{position:absolute;left:110px;right:170px;top:820px;height:130px;border-radius:32px;background:#0E1A33;border:8px solid #fff;overflow:hidden;z-index:30}.barra-t i{position:absolute;left:0;top:0;bottom:0;background:#FF8A00}.barra-t b{position:absolute;inset:0;display:grid;place-items:center;font:800 62px/1 "Baloo 2",sans-serif;color:#fff;padding-top:12px}
