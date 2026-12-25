// Quinta parte del motor (enero 2027): metraje real cuadro a cuadro, subtitulos por bloques, titulares con caja,
// mascota como pegatina, chat, notificaciones, transiciones de camara y cierre corto.
// CLIPS lo inyecta pagina3.py a partir del bloque "//== clips": { clave: {n, w, h, dir} }
const F = i => VOZ.frases[i].t0;                          // inicio de la frase i
const Ff = i => VOZ.frases[i].t1;                         // fin de la frase i
const P = (i, k) => { const w = VOZ.frases[i].palabras; if (k >= w.length) console.warn(`la frase ${i} no tiene palabra ${k}: «${VOZ.frases[i].texto}»`); return w[Math.min(k, w.length - 1)][1]; };         // inicio de la palabra k de la frase i
const FIN = () => VOZ.dur;                                // fin de la narracion
const _tomas = [];

// ---------------------------------------------------------------- montaje
function montarV(o = {}) {
  montar(Math.round((VOZ.dur + (o.cola ?? 0.7)) * 30) / 30);
  $('#esc').insertAdjacentHTML('beforeend', '<div id="peg"></div><div id="subs3"></div>');
  // el recuadro de marca es pequeño y no compite con el gancho
  if (o.sello === false) $('.sello').remove(); else $('.sello').classList.add('mini');
}
// coloca el metraje de una toma dentro de una escena. o: {x,y,w,h (marco), zoom:[a,b], pan:[x0,x1], panY:[y0,y1], origen:'50% 40%', off (cuadros), filtro, cls, abajo:true}
function toma(sel, id, clave, t0, t1, o = {}) {
  const c = CLIPS[clave]; if (!c) throw new Error('No existe el clip «' + clave + '» en el bloque clips');
  if ((t1 - t0) * 30 > c.n + 2 && !o.congela) console.warn(`clip ${clave}: dura ${(c.n / 30).toFixed(2)} s y se usa ${(t1 - t0).toFixed(2)} s; se congela al final`);
  const d = document.createElement('div'); d.className = 'toma' + (o.cls ? ' ' + o.cls : ''); d.id = id;
  Object.assign(d.style, { left: (o.x ?? 0) + 'px', top: (o.y ?? 0) + 'px', width: (o.w ?? 1080) + 'px', height: (o.h ?? 1920) + 'px' });
  d.innerHTML = '<img alt="">'; const img = d.firstChild; if (o.filtro) img.style.filter = o.filtro; img.style.transformOrigin = o.origen || '50% 45%';
  if (o.abajo) $(sel).appendChild(d); else $(sel).prepend(d);
  _tomas.push({ img, t0, t1, n: c.n, dir: c.dir, off: o.off || 0, u: '' });
  const z = o.zoom || [1.03, 1.13], p = o.pan || [0, 0], q = o.panY || [0, 0];
  TL.fromTo(img, { scale: z[0], xPercent: p[0], yPercent: q[0] }, { scale: z[1], xPercent: p[1], yPercent: q[1], duration: t1 - t0, ease: o.ease || 'none' }, t0);
  return '#' + id;
}
window.__seek = async t => {
  t = Math.max(t, 0.002);                                 // en 0 exacto GSAP no dibuja el estado inicial y el primer cuadro salia vacio
  TL.time(t, false); const ps = [];
  for (const q of _tomas) if (t >= q.t0 - 0.05 && t < q.t1 + 0.05) {
    const k = Math.max(1, Math.min(q.n, Math.floor((t - q.t0) * 30 + 1e-4) + 1 + q.off)), u = `../clips/${q.dir}/${String(k).padStart(4, '0')}.jpg`;
    if (q.u !== u) { q.u = u; q.img.src = u; ps.push(q.img.decode().catch(() => {})); }
  }
  if (ps.length) await Promise.all(ps);
};
// oscurece arriba y abajo para que el texto se lea sobre cualquier metraje. fuerza 0..1
function velo(sel, f = .55) { const d = document.createElement('div'); d.className = 'velo'; d.style.background = `linear-gradient(rgba(8,14,30,${f}) 0%,rgba(8,14,30,0) 32%,rgba(8,14,30,0) 52%,rgba(8,14,30,${Math.min(1, f + .15)}) 82%,rgba(8,14,30,${Math.min(1, f + .3)}) 100%)`; $(sel).appendChild(d); return d; }
// escena de metraje a pantalla completa, con su transicion de entrada
function plano(id, clave, t0, t1, o = {}) {
  const e = esc(id, 'marino'); escena(e, t0, t1); toma(e, id + 'v', clave, t0, t1, o);
  if (o.velo !== 0) velo(e, o.velo); if (t0 > 0.05) corte(t0, o.corte || 'seco', e); return e;
}
// escena partida: metraje arriba (o abajo) y fondo de marca en la otra mitad. Usa un clip en modo=medio
function medio(id, clave, t0, t1, o = {}) {
  const e = esc(id, o.fondo || 'azul'); escena(e, t0, t1); const arriba = o.lado !== 'abajo';
  if (o.rayos !== false) fondoRayos(e, t0, t1, 540, arriba ? 1400 : 560, .1);
  toma(e, id + 'v', clave, t0, t1, Object.assign({ y: arriba ? 0 : 960, h: 960, abajo: true }, o));
  $(e).insertAdjacentHTML('beforeend', `<i class="linea-medio" style="top:${952}px"></i>`); if (t0 > 0.05) corte(t0, o.corte || 'seco', e); return e;
}
// metraje como tarjeta inclinada sobre un fondo de marca (clip en modo=cuadro o cine)
function tarjetaV(sel, id, clave, t0, t1, o = {}) {
  const w = o.w ?? 860, h = o.h ?? 860, q = toma(sel, id, clave, t0, t1, Object.assign({ x: o.x ?? 540 - w / 2 - 30, y: o.y ?? 470, w, h, cls: 'marco', abajo: true }, o));
  gsap.set(q, { rotation: o.rot ?? -2.5 }); TL.from(q, { scale: .5, opacity: 0, rotation: (o.rot ?? -2.5) + 10, duration: .36, ease: 'back.out(1.8)' }, t0); S('soplo', t0, .6); return q;
}

// ---------------------------------------------------------------- transiciones: seco | zoom | latigo | destello | cortina | falla | nada
function corte(t, tipo = 'seco', entra) {
  if (tipo === 'nada') return;
  if (tipo === 'cortina') return cortina(t);
  if (tipo === 'destello') { destello(t, '#fff', .3); S('soplo', t - .18, .8); return; }
  if (tipo === 'zoom') { TL.fromTo('#zoom', { scale: 1 }, { scale: 1.7, duration: .14, ease: 'power3.in', immediateRender: false }, t - .14).set('#zoom', { scale: 1 }, t); if (entra) TL.fromTo(entra, { scale: 1.4 }, { scale: 1, duration: .3, ease: 'power3.out', immediateRender: false }, t); S('soplo', t - .2, 1); return; }
  if (tipo === 'latigo') {                                // barrido rapido con desenfoque; la escala tapa los bordes
    TL.fromTo('#zoom', { x: 0, scale: 1, filter: 'blur(0px)' }, { x: -330, scale: 1.7, filter: 'blur(18px)', duration: .13, ease: 'power2.in', immediateRender: false }, t - .13)
      .set('#zoom', { x: 330 }, t).to('#zoom', { x: 0, scale: 1, filter: 'blur(0px)', duration: .24, ease: 'power3.out' }, t); S('zip', t - .1, 1.2); S('soplo', t - .2, .8); return;
  }
  if (tipo === 'falla') {                                 // pantalla que falla: franjas y desfase de color
    for (let i = 0; i < 9; i++) { const f = document.createElement('i'); f.className = 'falla'; Object.assign(f.style, { top: R(0, 1880) + 'px', height: R(14, 120) + 'px', background: ['#1768F8', '#FF4D4D', '#fff', '#0E1A33'][i % 4] }); $('#capa').appendChild(f); gsap.set(f, { autoAlpha: 0 }); const a = t - .14 + R(0, .2); TL.set(f, { autoAlpha: R(.5, .95), x: R(-300, 300) }, a).set(f, { x: R(-300, 300) }, a + .05).set(f, { autoAlpha: 0 }, a + .1); }
    sacudir(t - .08, 30, .28); S('chispa', t - .12, 1.4); S('error', t - .02, .5); return;
  }
  if (entra) TL.fromTo(entra, { scale: 1.09 }, { scale: 1, duration: .32, ease: 'power3.out', immediateRender: false }, t); S('raya', t - .05, .35);
}
// golpe de zoom sobre una palabra (enfatiza sin cortar)
function acento(t, z = 1.1, d = .5) { TL.fromTo('#zoom', { scale: 1 }, { scale: z, duration: .1, ease: 'power3.out', immediateRender: false }, t).to('#zoom', { scale: 1, duration: d, ease: 'power2.inOut' }, t + .12); S('golpe', t, .7); }

// ---------------------------------------------------------------- textos
// titular con caja por linea, como el texto nativo de TikTok. <b> = caja naranja, <u> = caja roja, <em> = caja azul
function titular(sel, id, html, y, t0, t1, o = {}) {
  const d = document.createElement('div'); d.className = 'tit' + (o.cls ? ' ' + o.cls : ''); d.id = id; d.style.top = y + 'px'; d.style.fontSize = (o.tam || 96) + 'px';
  d.innerHTML = html.split('|').map(l => { l = l.trim(); const solo = /^<(b|u|em)>[^<]*<\/\1>$/.test(l); return `<div class="tl${solo ? ' solo' : ''}"><span>${l}</span></div>`; }).join(''); $(sel).appendChild(d);
  const ls = $$(`#${id} .tl`); gsap.set(ls, { rotation: o.rot ?? -1.5 });
  if (t0 > 0.03) { TL.from(ls, { scale: .4, opacity: 0, y: 60, duration: .3, ease: 'back.out(2.2)', stagger: o.st ?? .09 }, t0); S('pop', t0, .9); }
  else TL.fromTo(ls, { scale: 1.07 }, { scale: 1, duration: .28, ease: 'power3.out', stagger: .05 }, 0);         // en el gancho ya esta en pantalla desde el primer cuadro
  if (t1) TL.to(ls, { scale: .6, opacity: 0, duration: .16, ease: 'power2.in', stagger: .03 }, t1 - .18);
  return '#' + id;
}
// subtitulos: bloques de pocas palabras; la palabra que suena se marca. o: {y, max, ocultar:[i], porFrase:{i:{y,cls}}}
const COLOR_VOZ = { N: '#fff', A: '#fff', L: '#FFD23F', H: '#9AD4FF', G: '#FFC2B0' };
function subs3(o = {}) {
  const caja = $('#subs3'), max = o.max ?? 17; let zi = 0;
  VOZ.frases.forEach((f, i) => {
    if (o.ocultar && o.ocultar.includes(i)) return;
    const ops = (o.porFrase || {})[i] || {}, bl = []; let b = [], n = 0;
    f.palabras.forEach((p, k) => { const l = p[0].length; if (b.length && (n + l > max || b.length >= 4)) { bl.push(b); b = []; n = 0; } b.push(p); n += l + 1; if (/[.,;:!?…]$/.test(p[0]) && k < f.palabras.length - 1 && n > 5) { bl.push(b); b = []; n = 0; } });
    if (b.length) bl.push(b);
    // no dejar una palabra corta sola al final
    if (bl.length > 1 && bl[bl.length - 1].length === 1 && bl[bl.length - 1][0][0].length < 5 && bl[bl.length - 2].length < 4) { const u = bl.pop(); bl[bl.length - 1].push(...u); }
    const sig = VOZ.frases[i + 1];
    bl.forEach((g, j) => {
      const d = document.createElement('div'); d.className = 's3' + (ops.cls ? ' ' + ops.cls : ''); d.style.top = (ops.y ?? o.y ?? 1235) + 'px'; d.style.color = COLOR_VOZ[f.quien] || '#fff'; if (o.tam) d.style.fontSize = o.tam + 'px';
      d.innerHTML = g.map(p => `<span class="p3">${p[0]}</span>`).join(' '); caja.appendChild(d); gsap.set(d, { autoAlpha: 0 });
      const ini = Math.max(0, g[0][1] - .03), fin = j < bl.length - 1 ? bl[j + 1][0][1] - .03 : Math.min(f.t1 + .32, sig ? sig.t0 - .04 : f.t1 + .5);
      TL.set(d, { autoAlpha: 1 }, ini).set(d, { autoAlpha: 0 }, fin).fromTo(d, { scale: .82, y: 16 }, { scale: 1, y: 0, duration: .13, ease: 'back.out(2.6)' }, ini);
      [...d.children].forEach((s, k) => TL.set(s, { className: 'p3 on' }, g[k][1] - .02).set(s, { className: 'p3' }, k < g.length - 1 ? g[k + 1][1] - .02 : Math.max(g[k][2], g[k][1] + .12)));
    });
  });
}

// ---------------------------------------------------------------- mascota como pegatina (borde blanco) sobre el metraje
// pega('m1', {x,y,w,rot,entra:'abajo|izq|der|pop'}, t0, t1). Luego se usan cara('m1',...), salta('m1',...), habla('m1', i0, i1)...
function pega(id, o, t0, t1) {
  const w = o.w ?? 430, d = document.createElement('div'); d.className = 'pj pegatina'; d.id = id + '-w'; Object.assign(d.style, { left: (o.x ?? 600) + 'px', top: (o.y ?? 860) + 'px', width: w + 'px' }); d.innerHTML = chuti(id); $('#peg').appendChild(d);
  if (o.acc) [].concat(o.acc).forEach(a => accesorio(id, a)); const q = '#' + id + '-w'; gsap.set(q, { rotation: o.rot ?? 0, autoAlpha: 0 }); TL.set(q, { autoAlpha: 1 }, t0);
  const de = { abajo: { y: 900 }, izq: { x: -900, rotation: -30 }, der: { x: 900, rotation: 30 }, pop: { scale: 0, rotation: -25 } }[o.entra || 'pop'];
  if (t0 > 0.03) { TL.from(q, Object.assign({ duration: .42, ease: 'back.out(1.6)', immediateRender: false }, de), t0); S(o.entra === 'pop' || !o.entra ? 'pop' : 'zip', t0, .9); }
  if (t1 && t1 < window.__dur) { TL.to(q, { scale: 0, rotation: 20, duration: .16, ease: 'power2.in' }, t1 - .16).set(q, { autoAlpha: 0 }, t1); }
  return q;
}
// la boca se mueve con las frases i0..i1
function habla(id, i0, i1 = i0, fin = 'feliz') { if (fin === 'triste') { for (let i = i0; i <= i1; i++) { VOZ.frases[i].palabras.forEach((p, k) => { cara(id, p[1], { boca: 'o' }); cara(id, (p[1] + p[2]) / 2, { boca: 'triste' }); }); cara(id, Ff(i), { boca: 'triste' }); } } else bocaVoz(id, i0, i1, { fin }); for (let i = i0; i <= i1; i++) TL.to(`#${id} .todo`, { scaleY: 1.045, scaleX: .985, svgOrigin: '350 560', duration: .11, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, Math.round((Ff(i) - F(i)) / .11 / 2) * 2 - 1) }, F(i)); }

// ---------------------------------------------------------------- piezas de interfaz
// notificacion que cae desde arriba: notif('n1', {titulo, texto, icono:'!', color}, t0, t1, y)
function notif(id, o, t0, t1, y = 250) {
  $('#peg').insertAdjacentHTML('beforeend', `<div class="notif" id="${id}" style="top:${y}px"><i style="background:${o.color || '#1768F8'}">${o.icono || '!'}</i><div><b>${o.titulo}</b><span>${o.texto}</span></div><em>ahora</em></div>`);
  gsap.set('#' + id, { autoAlpha: 0 }); TL.set('#' + id, { autoAlpha: 1 }, t0).from('#' + id, { y: -500, duration: .4, ease: 'back.out(1.5)', immediateRender: false }, t0); S('timbre', t0, .8); TL.to('#' + id, { x: 6, duration: .04, yoyo: true, repeat: 5 }, t0 + .4);
  if (t1) TL.to('#' + id, { y: -500, duration: .22, ease: 'power2.in' }, t1 - .22).set('#' + id, { autoAlpha: 0 }, t1); return '#' + id;
}
// conversacion: chat(sel, 'c1', {y, titulo, sub}, [{de:'yo|el', texto, t, escribe:.5}, ...])
function chat(sel, id, o, ms) {
  $(sel).insertAdjacentHTML('beforeend', `<div class="chat" id="${id}" style="top:${o.y ?? 260}px;height:${o.h ?? 900}px"><div class="chat__cab"><img src="${IMG}/mascota.png" alt=""><div><b>${o.titulo || 'Chuta, Mi PC!'}</b><span>${o.sub || 'en línea'}</span></div></div><div class="chat__cuerpo"><div class="chat__rollo" id="${id}r"></div></div></div>`);
  if (o.t0 != null && o.t0 > .03) TL.from('#' + id, { y: 1600, duration: .4, ease: 'back.out(1.2)' }, o.t0);
  const rollo = $(`#${id}r`), alto = (o.h ?? 900) - 150; ms.forEach((m, k) => { rollo.insertAdjacentHTML('beforeend', `<div class="glo ${m.de === 'yo' ? 'yo' : 'el'}" id="${id}g${k}">${m.texto}</div>`); });
  ms.forEach((m, k) => { const g = $(`#${id}g${k}`), fondo = g.offsetTop + g.offsetHeight + 26; if (m.t > .05) TL.from(g, { scale: 0, opacity: 0, transformOrigin: m.de === 'yo' ? '100% 100%' : '0% 100%', duration: .26, ease: 'back.out(2)' }, m.t); S(m.de === 'yo' ? 'burbuja' : 'pop', m.t, 1); if (fondo > alto) TL.to(rollo, { y: alto - fondo, duration: .24, ease: 'power2.out' }, m.t); });
  return '#' + id;
}
// marcador que suma puntos: marcador('mk', y) y punto('mk', t, valor)
function marcador(sel, id, y, txt = 'Tu puntaje') { $(sel).insertAdjacentHTML('beforeend', `<div class="marcador" id="${id}" style="top:${y}px"><span>${txt}</span><b id="${id}n">0</b></div>`); return '#' + id; }
function punto(id, t, v) { TL.set(`#${id}n`, { textContent: v }, t).fromTo(`#${id}n`, { scale: 1.9 }, { scale: 1, duration: .3, ease: 'back.out(2.4)', immediateRender: false }, t); S('moneda', t, 1); }
// etiqueta con borde que apunta algo en el metraje
function rotulo(sel, id, html, x, y, t0, t1, o = {}) { const q = etiqueta(sel, id, html, x, y, (o.cls || '') + ' gr', o.rot ?? -4); pop(q, t0); if (t1) TL.to(q, { scale: 0, duration: .14, ease: 'power2.in' }, t1 - .14); return q; }

// ---------------------------------------------------------------- cierre corto con la voz encima
// cierre3({t0, titulo, sub, clip, boton}): fondo de marca, mascota, llamado y WhatsApp. Dura hasta el final.
function cierre3(o) {
  const t0 = o.t0, t1 = o.t1 ?? window.__dur, e = esc(o.id || 'cz', o.fondo || 'azul'); escena(e, t0, t1); corte(t0, o.corte || 'zoom', e); fondoRayos(e, t0, t1, 510, 760, .14);
  $(e).insertAdjacentHTML('beforeend', `<div class="tx borde cz-t" style="top:${o.y ?? 250}px;font-size:${o.tam || 150}px">${o.titulo}</div>`); texto(`${e} .cz-t`, t0 + .04, { st: .05 });
  const c = (o.id || 'cz') + 'p'; pjc(e, c, { w: o.w ?? 760, cx: 510, piso: o.piso ?? 1130 }); cara(c, t0, { ojos: 'feliz', boca: 'feliz' }); TL.from(`#${c}-w`, { y: 900, duration: .4, ease: 'back.out(1.6)' }, t0 + .08); salta(c, t0 + .55, 90, .4); saluda(c, t0 + 1.0, 'bi', 3);
  if (o.boton !== false) { $(e).insertAdjacentHTML('beforeend', `<div class="abs cz-w" style="left:0;right:60px;top:${o.yBoton ?? 1420}px;text-align:center"><span class="wa">${WA}${NUM}</span></div>`); TL.from(`${e} .cz-w`, { y: 300, opacity: 0, duration: .4, ease: 'back.out(1.7)' }, t0 + .2); if (t1 - t0 > 1.4) late(`${e} .wa`, t0 + .8, t1, 1.06); }
  if (o.sub) { $(e).insertAdjacentHTML('beforeend', `<div class="sub cz-s" style="top:${(o.yBoton ?? 1420) + 170}px;font-size:42px">${o.sub}</div>`); }
  confeti(t0 + .3, 510, 1000, 34); S('campana', t0 + .1, .9); return e;
}
// musica del video: pista('gypsy', {desde: segundos, vol: dB extra, sube: [[t0,t1]] tramos sin agachar})
function pista(nombre, o = {}) { window.__pista = Object.assign({ nombre }, o); }

// ================================================================ escenas reutilizables
// encadena planos: [clave de clip | funcion(t0,t1), t0, opciones]; cada uno termina donde empieza el siguiente
function secuencia(ps, fin) { return ps.map((p, i) => { const t1 = i < ps.length - 1 ? ps[i + 1][1] : (fin ?? window.__dur); return typeof p[0] === 'function' ? p[0](p[1], t1) : plano(p[2]?.id || 'q' + i + p[0], p[0], p[1], t1, p[2] || {}); }); }
// la laptop en grande sobre fondo de marca. o: {fondo, frases:[i0,i1], ojos, boca, cejas, w, cx, piso, acc, tiembla, llora, corte, fuerza}
function solo(id, t0, t1, o = {}) {
  const e = esc(id, o.fondo || 'azul'); escena(e, t0, t1); if (t0 > .05) corte(t0, o.corte || 'zoom', e); fondoRayos(e, t0, t1, 510, o.yr ?? 860, o.fuerza ?? .16);
  const c = id + 'p'; pjc(e, c, { w: o.w ?? 860, cx: o.cx ?? 505, piso: o.piso ?? 1130 }); if (o.acc) [].concat(o.acc).forEach(a => accesorio(c, a));
  cara(c, t0, { ojos: o.ojos || 'normal', boca: o.boca || 'feliz', cejas: o.cejas, gota: o.gota }); if (t0 > .05) TL.from(`#${c}-w`, { y: 500, scale: .7, duration: .34, ease: 'back.out(1.7)' }, t0);
  if (o.frases) habla(c, o.frases[0], o.frases[1] ?? o.frases[0], o.fin || o.boca || 'feliz'); if (o.tiembla) tiembla(c, t0 + .1, t1 - .05, o.tiembla === true ? 7 : o.tiembla); if (o.llora) llora(c, t0 + .2, t1); if (o.ojos === 'espiral') espirales(c, t0, t1);
  return e;
}
// la laptop como pegatina que habla encima del metraje
function pegaHabla(id, i0, i1, o = {}, t0, t1) { pega(id, o, t0 ?? F(i0) - .05, t1 ?? Ff(i1) + .12); cara(id, t0 ?? F(i0) - .05, { ojos: o.ojos || 'normal', boca: o.boca || 'feliz', cejas: o.cejas }); habla(id, i0, i1, o.fin || o.boca || 'feliz'); if (o.ojos === 'espiral') espirales(id, F(i0), Ff(i1)); }
// numero gigante de una lista (5, 4, 3...) con titulo al lado
function puesto(sel, id, n, txt, y, t0, o = {}) { $(sel).insertAdjacentHTML('beforeend', `<div class="puesto" id="${id}" style="top:${y}px"><b>${n}</b><span>${txt}</span></div>`); TL.from(`#${id} b`, { scale: 3.2, opacity: 0, duration: .24, ease: 'power3.in' }, t0); TL.from(`#${id} span`, { x: -260, opacity: 0, duration: .3, ease: 'power3.out' }, t0 + .22); S('golpe', t0 + .22, 1); sacudir(t0 + .22, 12, .25); return '#' + id; }
// cintillo de documental: nombre comun y nombre "cientifico"
function cintillo(sel, id, nombre, latin, y, t0) { $(sel).insertAdjacentHTML('beforeend', `<div class="cinta-doc" id="${id}" style="top:${y}px"><b>${nombre}</b><i>${latin}</i></div>`); TL.from('#' + id, { x: -900, duration: .5, ease: 'power3.out' }, t0); S('soplo', t0, .5); return '#' + id; }
// Administrador de tareas. o: {y, h, pestanas:[...], activa, cab:[..], filas:[[..]], }  -> ids: #id-f0.. filas, #id-c0.. cabeceras, #id-p0.. pestanas
function tareas(sel, id, o) {
  $(sel).insertAdjacentHTML('beforeend', `<div class="tar" id="${id}" style="top:${o.y ?? 330}px"><div class="tar__b">Administrador de tareas</div><div class="tar__p">${(o.pestanas || []).map((p, i) => `<span id="${id}-p${i}" class="${i === (o.activa ?? 0) ? 'on' : ''}">${p}</span>`).join('')}</div><div class="tar__c">${o.cab.map((c, i) => `<b id="${id}-c${i}">${c}</b>`).join('')}</div>${o.filas.map((f, i) => `<div class="tar__f" id="${id}-f${i}">${f.map((c, k) => `<span class="${k ? 'num' : ''}">${c}</span>`).join('')}</div>`).join('')}</div>`);
  if (o.t0 != null) aparece('#' + id, o.t0, { son: 'soplo' }); return '#' + id;
}
// sube la fila k de la tabla al primer puesto en el instante t
function subeFila(id, k, t) { const h = $(`#${id}-f1`).offsetTop - $(`#${id}-f0`).offsetTop; TL.to(`#${id}-f${k}`, { y: -h * k, zIndex: 3, position: 'relative', duration: .4, ease: 'power3.inOut' }, t); for (let i = 0; i < k; i++) TL.to(`#${id}-f${i}`, { y: h, duration: .4, ease: 'power3.inOut' }, t); S('zip', t, 1); }
// teclas grandes: atajo(sel, 'k', ['Ctrl','Shift','Esc'], y, [t1,t2,t3])
function atajo(sel, id, ks, y, ts) { $(sel).insertAdjacentHTML('beforeend', `<div class="ata" id="${id}" style="top:${y}px">${ks.map((k, i) => `${i ? '<i>+</i>' : ''}<b id="${id}${i}">${k}</b>`).join('')}</div>`); gsap.set('#' + id, { autoAlpha: 0 }); TL.set('#' + id, { autoAlpha: 1 }, ts[0] - .13); $$(`#${id} i`).forEach((x, i) => TL.from(x, { scale: 0, duration: .15 }, ts[i + 1] - .14)); ks.forEach((k, i) => { TL.from(`#${id}${i}`, { y: -260, opacity: 0, duration: .22, ease: 'back.out(2)' }, ts[i] - .12); TL.to(`#${id}${i}`, { y: 10, boxShadow: '0 4px 0 #0E1A33', duration: .06, yoyo: true, repeat: 1 }, ts[i] + .14); S('tecla', ts[i], 1.5); }); return '#' + id; }
// raton que llega a (x,y) y hace clic en t
function raton(sel, id, x0, y0, x, y, t, o = {}) { $(sel).insertAdjacentHTML('beforeend', `<svg class="raton" id="${id}" viewBox="0 0 24 24" style="left:${x}px;top:${y}px"><path d="M4 2 L4 20 L9 15.5 L12.4 22 L15.6 20.4 L12.4 14.2 L19 14 Z" fill="#fff" stroke="#0E1A33" stroke-width="1.7" stroke-linejoin="round"/></svg>`); const q = '#' + id; gsap.set(q, { autoAlpha: 0 }); TL.set(q, { autoAlpha: 1 }, t - (o.d ?? .55) - .04); TL.fromTo(q, { x: x0 - x, y: y0 - y }, { x: 0, y: 0, duration: o.d ?? .55, ease: 'power2.inOut' }, t - (o.d ?? .55)).to(q, { scale: .78, duration: .06, yoyo: true, repeat: 1, transformOrigin: '20% 10%' }, t); S('clic', t, 1.3); return q; }
// pantalla de Windows a pantalla completa: tipo 'azul' (error) o 'actualiza'
function pantallaWin(id, t0, t1, tipo, o = {}) {
  const e = esc(id, 'marino'); escena(e, t0, t1); if (t0 > .05) corte(t0, o.corte || 'falla', e);
  const giro = '<div class="giro">' + Array.from({ length: 8 }, (_, i) => `<i style="transform:rotate(${i * 45}deg) translateY(-70px);opacity:${1 - i * .11}"></i>`).join('') + '</div>';
  $(e).insertAdjacentHTML('beforeend', tipo === 'negro' ? `<div class="pw negro"><p>Tu dispositivo tuvo un problema y necesita reiniciarse.</p><p class="pw__pc"><span id="${id}n">0</span> % completado</p><p class="pw__cod" id="${id}c">Código de detención:<br><b>${o.codigo || 'MEMORY_MANAGEMENT'}</b></p></div>` : tipo === 'azul' ? `<div class="pw azul"><div class="pw__cara">:-(</div><p>Tu PC tuvo un problema y necesita reiniciarse.</p><p class="pw__pc"><span id="${id}n">0</span> % completado</p><p class="pw__cod" id="${id}c">Código de detención:<br><b>${o.codigo || 'MEMORY_MANAGEMENT'}</b></p></div>` : `<div class="pw act">${giro}<p>Actualizando Windows</p><p class="pw__pc"><span id="${id}n">${o.de ?? 3}</span> %</p><p class="pw__ch">No apague el equipo.<br>Esto va a tardar un ratito.</p></div>`);
  if (tipo !== 'actualiza') contador(`#${id}n`, t0 + .2, 0, o.a ?? 20, Math.max(.6, t1 - t0 - .3)); else TL.to(`${e} .giro`, { rotation: 360 * Math.max(1, Math.round((t1 - t0) / 1.4)), duration: t1 - t0, ease: 'none' }, t0);
  return e;
}
// ruedita de carga
function ruedita(sel, id, x, y, tam, t0, t1, color = '#fff') { $(sel).insertAdjacentHTML('beforeend', `<div class="rue" id="${id}" style="left:${x - tam / 2}px;top:${y - tam / 2}px;width:${tam}px;height:${tam}px;border-width:${tam * .11}px;border-color:rgba(255,255,255,.24);border-top-color:${color}"></div>`); TL.fromTo('#' + id, { rotation: 0 }, { rotation: 360 * Math.max(1, Math.round((t1 - t0) / .95)), duration: t1 - t0, ease: 'none' }, t0); return '#' + id; }
// marco de camara de celular con obturador en t
function camaraFoto(sel, id, t0, t) { $(sel).insertAdjacentHTML('beforeend', `<div class="cam-f" id="${id}"><i></i><i></i><i></i><i></i><u></u></div>`); aparece('#' + id, t0, { son: 'pop' }); TL.to(`#${id} u`, { scale: .72, duration: .08, yoyo: true, repeat: 1 }, t); destello(t + .06, '#fff', .3); S('clic', t, 1.6); return '#' + id; }
// etiqueta fija de aclaracion
function aviso(sel, txt, y = 1640) { $(sel).insertAdjacentHTML('beforeend', `<div class="aviso" style="top:${y}px">${txt}</div>`); }
// cierre con precio. o: {t0, tv (segundo en que suena el precio), nombre, valor, nota, normal, acc}
function cierrePrecio(o) {
  const t0 = o.t0, t1 = o.t1 ?? window.__dur, id = o.id || 'cp', e = esc(id, o.fondo || 'azul'), y = o.y ?? 520; escena(e, t0, t1); corte(t0, o.corte || 'zoom', e); fondoRayos(e, t0, t1, 510, 760, .14);
  const c = id + 'p'; pjc(e, c, { w: o.w ?? 440, cx: 520, piso: y + 22 }); sinSombra(c, t0, .01); if (o.acc) [].concat(o.acc).forEach(a => accesorio(c, a)); cara(c, t0, { ojos: 'feliz', boca: 'feliz' });
  $(e).insertAdjacentHTML('beforeend', `<div class="pc" id="${id}x" style="top:${y}px"><div class="pc__n">${o.nombre}</div><div class="pc__v inc" id="${id}v">$?</div><div class="pc__t">${o.nota || ''}</div>${o.normal ? `<div class="pc__l" id="${id}l">Precio de lanzamiento hasta el 28/02/2027<br>Precio normal: <b>${o.normal}</b></div>` : ''}</div>`);
  TL.from(`#${id}x`, { y: 900, rotation: -6, duration: .38, ease: 'back.out(1.4)' }, t0 + .04); TL.from(`#${c}-w`, { y: 700, duration: .4, ease: 'back.out(1.5)' }, t0 + .22);
  const tv = o.tv ?? t0 + .6; TL.set(`#${id}v`, { textContent: o.valor, className: 'pc__v' }, tv).fromTo(`#${id}v`, { scale: .3, rotation: -16 }, { scale: 1, rotation: 0, duration: .32, ease: 'back.out(2.4)', immediateRender: false }, tv); if (o.normal) { gsap.set(`#${id}l`, { autoAlpha: 0 }); TL.set(`#${id}l`, { autoAlpha: 1 }, tv + .1).from(`#${id}l`, { y: 20, duration: .2, immediateRender: false }, tv + .1); } S('moneda', tv, 1.2); S('golpe', tv, .8); confeti(tv, 510, 700, 30); salta(c, tv + .1, 80, .4); if (t1 - tv > 1.6) saluda(c, tv + .7, 'bi', 3);
  $(e).insertAdjacentHTML('beforeend', `<div class="abs cz-w" style="left:0;right:60px;top:1440px;text-align:center"><span class="wa">${WA}${NUM}</span></div>`); TL.from(`${e} .cz-w`, { y: 300, opacity: 0, duration: .4, ease: 'back.out(1.7)' }, t0 + .25); if (t1 - t0 > 1.6) late(`${e} .wa`, t0 + .9, t1, 1.05);
  return e;
}
// boton de WhatsApp al pie de una escena de metraje
function pieWA(sel, t, y = 1450, txt) { const k = 'pw' + Math.round(t * 1000); $(sel).insertAdjacentHTML('beforeend', `<div class="abs" id="${k}" style="left:0;right:60px;top:${y}px;text-align:center;z-index:33">${txt ? `<div class="pie-t">${txt}</div>` : ''}<span class="wa">${WA}${NUM}</span></div>`); TL.from('#' + k, { y: 260, opacity: 0, duration: .36, ease: 'back.out(1.7)' }, t); S('pop', t, .7); }
