//== clips
ataud = ia:104 desde=0 dur=3.8 foco=34>42
ataud2 = ia:104 desde=.4 dur=3.4 foco=40 acerca=1.25 focoy=60
tarj = coverr-shopping-online-with-tablet desde=2 dur=5 foco=50
//== voz
!vel=1.22 pausa=0.08
@a
Te dijeron que Windows 10 ya está muerto. || Te dijeron que Windows diez ya está muerto. | pausa=0.2
@b
[L] ¡Sigo vivo! ¡Sáquenme de aquí! | pausa=0.25
@c
Despacio. El soporte normal sí se acabó, en octubre de 2025. || Despacio. El soporte normal sí se acabó, en octubre de dos mil veinticinco.
@d
Pero Microsoft abrió una prórroga: parches de seguridad hasta octubre de 2027. || Pero Microsoft abrió una prórroga: parches de seguridad hasta octubre de dos mil veintisiete.
@e
Y hay una forma de activarla sin pagar: sincronizando tu configuración con una cuenta de Microsoft.
@f
Está en Configuración, Actualización y seguridad, Windows Update. Busca: Registrarte ahora. || Está en Configuración, Actualización y seguridad, Windows apdéit. Busca: Registrarte ahora.
@g
Así que tranqui: por eso no tienes que comprar otra laptop.
@h
¿No te sale la opción? Escríbenos, y la buscamos juntos.
//== css
.lin{position:absolute;left:90px;right:150px;top:440px;height:36px;border-radius:18px;background:rgba(255,255,255,.25);z-index:12}
.lin>i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:18px;background:#FF8A00}
.hito{position:absolute;z-index:14;text-align:center;font:700 44px/1.2 "Poppins",sans-serif;color:#fff;width:420px}
.hito b{display:block;font:800 104px/1 "Baloo 2",sans-serif}
.hito u{display:block;width:70px;height:70px;border-radius:50%;border:12px solid #fff;margin:0 auto 26px;text-decoration:none}
.ops{position:absolute;left:70px;right:130px;top:330px;z-index:14;display:grid;gap:30px}
.op3{display:flex;align-items:center;gap:26px;background:#fff;border:8px solid #0E1A33;border-radius:38px;padding:34px 36px 28px;color:#0E1A33}
.op3 span{flex:1;font:700 48px/1.2 "Poppins",sans-serif}
.op3 b{font:800 104px/1 "Baloo 2",sans-serif;color:#FF8A00;padding-top:12px}
.ruta{position:absolute;left:70px;right:130px;top:330px;z-index:14;display:grid;gap:26px;justify-items:start}
.ruta div{background:#fff;color:#0E1A33;border-radius:26px;padding:28px 40px 24px;font:700 56px/1.1 "Poppins",sans-serif;border:7px solid #0E1A33}
.ruta .bot{background:#FF8A00;margin-left:60px;margin-top:14px;font-size:66px}
//== guion
montarV({ cola: 1.0 }); pista('suspenso', { desde: 8 });
const A = plano('a', 'ataud', 0, M('b'), { velo: .3, zoom: [1.0, 1.14] }); titular(A, 'ta', 'Windows 10|<u>está MUERTO</u>', 300, 0, null, { tam: 122 }); S('trueno', .05, 1);
const B = plano('b', 'ataud2', M('b'), M('c'), { corte: 'falla', zoom: [1.0, 1.1] }); sacudir(M('b'), 26, .8);
pegaHabla('pb', 1, 1, { x: 190, y: 420, w: 680, rot: 6, entra: 'abajo', ojos: 'normal', boca: 'dientes', cejas: 14 }, M('b') + .02, M('c')); S('caja', M('b'), 1.2); S('fanfarria', M('b') + .3, .4);
const C = esc('c', 'marino'); escena(C, M('c'), M('e')); corte(M('c'), 'latigo', C); fondoRayos(C, M('c'), M('e'), 510, 700, .08);
$(C).insertAdjacentHTML('beforeend', '<div class="lin"><i id="li"></i></div><div class="hito" id="h1" style="left:60px;top:423px"><u style="background:#FF4D4D"></u><b>2025</b>Fin del soporte normal<br>(octubre)</div><div class="hito" id="h2" style="left:550px;top:423px"><u style="background:#FF8A00"></u><b>2027</b>Fin de la prórroga<br>(octubre)</div>');
pop('#h1', P(2, 1)); TL.to('#li', { width: '22%', duration: .4 }, P(2, 1)); pjc(C, 'mc4', { w: 400, cx: 510, piso: 1175 }); cara('mc4', M('c'), { ojos: 'normal', boca: 'linea' }); mira('mc4', M('c') + .2, -14, -14); mira('mc4', P(3, 3), 16, -14); cara('mc4', P(3, 8), { ojos: 'feliz', boca: 'feliz' }); salta('mc4', P(3, 8), 90, .4); TL.to('#h1 b', { color: '#FF4D4D', duration: .1 }, P(2, 6)); TL.to('#li', { width: '78%', duration: Math.max(.6, P(3, 8) - P(3, 3)), ease: 'power2.inOut' }, P(3, 3)); S('sube', P(3, 3), .9);
pop('#h2', P(3, 8)); S('campana', P(3, 8), 1); confeti(P(3, 8) + .1, 760, 500, 22); titular(C, 'tc', '<b>Parches de seguridad</b>', 270, P(3, 5), null, { tam: 84 });
const E = esc('e', 'azul'); escena(E, M('e'), M('f')); corte(M('e'), 'cortina', E); fondoRayos(E, M('e'), M('f'), 510, 760, .1);
$(E).insertAdjacentHTML('beforeend', '<div class="ops"><div class="op3" id="o1"><span>Sincronizar tu configuración</span><b>$0</b></div><div class="op3" id="o2"><span>Canjear puntos de Microsoft</span><b style="font-size:74px">1.000</b></div><div class="op3" id="o3"><span>Pagar una sola vez</span><b>$30</b></div></div>');
['#o1', '#o2', '#o3'].forEach((q, i) => aparece(q, M('e') + .1 + i * .22, { son: 'pop' }));
TL.to('#o2,#o3', { opacity: .35, scale: .95, duration: .2 }, P(4, 8)).to('#o1', { scale: 1.07, duration: .3, ease: 'back.out(3)' }, P(4, 8)).to('#o1', { boxShadow: '0 0 0 14px #FF8A00', duration: .2 }, P(4, 8)); S('moneda', P(4, 8), 1.2);
const G = esc('f', 'azul'); escena(G, M('f'), M('g')); corte(M('f'), 'seco', G); fondoRayos(G, M('f'), M('g'), 510, 760, .1);
$(G).insertAdjacentHTML('beforeend', '<div class="ruta"><div id="r1">Configuración</div><div id="r2" style="margin-left:40px">Actualización y seguridad</div><div id="r3" style="margin-left:80px">Windows Update</div><div class="bot" id="r4">Registrarte ahora</div></div>');
[['#r1', 2], ['#r2', 3], ['#r3', 6], ['#r4', 9]].forEach(([q, k]) => aparece(q, P(5, k) - .05, { son: 'pop' }));
raton(G, 'rg', 960, 1400, 560, 900, P(5, 10) + .35, { d: .5 }); TL.to('#r4', { scale: .95, duration: .07, yoyo: true, repeat: 1 }, P(5, 10) + .35);
titular(G, 'rq', 'Requisitos: versión 22H2 y|cuenta de administrador', 1070, P(5, 6), null, { tam: 52, rot: 0 });
const J = plano('g', 'tarj', M('g'), M('h'), { corte: 'zoom' }); estampaEn(J, 'es', 'NO HACE FALTA', 60, 560, 'r', 104); estampa('#es', P(6, 5)); S('error', P(6, 5), .6);
cierre3({ t0: M('h'), titulo: '¿No te sale <span class="hl">la opción?</span>', tam: 132, sub: 'La buscamos contigo · Cuenca y remoto' });
subs3({ porFrase: { 2: { y: 1210 }, 3: { y: 1210 }, 4: { y: 1230 }, 5: { y: 1290 }, 7: { y: 1190 } } });
