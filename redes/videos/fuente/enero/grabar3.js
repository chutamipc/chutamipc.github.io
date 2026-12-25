// Uso: node grabar3.js <video.html> <salida.mp4|-> <carpeta_muestras> [todo|muestras|lista] [paso_s | t1,t2,...] [partes]
// Recorre la linea de tiempo cuadro por cuadro. En modo "todo" reparte los cuadros entre varias paginas y une los tramos.
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const path = require('path'), fs = require('fs');
(async () => {
  const [html, salida, muestras, modo = 'todo', extra, partes = '1'] = process.argv.slice(2), fps = 30, nombre = path.basename(html, '.html'), errores = new Set();
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-gpu', '--force-color-profile=srgb'] });
  const abre = async () => {
    const page = await (await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })).newPage();
    page.on('pageerror', e => errores.add(e.message)); page.on('requestfailed', r => { if (!/clips/.test(r.url())) errores.add('fallo ' + r.url()); }); page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errores.add(m.text()); });
    await page.goto('file://' + path.resolve(html), { waitUntil: 'load' }); await page.waitForFunction(() => window.__listo === true || window.__error, null, { timeout: 40000 });
    const er = await page.evaluate(() => window.__error); if (er) throw new Error('El guion fallo: ' + er); return page;
  };
  const p0 = await abre(), info = await p0.evaluate(() => ({ dur: window.__dur, sonidos: window.__sonidos, cortes: window.__cortes, musica: window.__musica || null, pista: window.__pista || null, voz: window.__voz || null }));
  const dur = info.dur, total = Math.round(dur * fps); fs.writeFileSync(path.join(path.dirname(path.resolve(html)), nombre + '.json'), JSON.stringify(info));
  if (modo !== 'todo') {
    let ts = []; if (modo === 'lista') ts = extra.split(',').map(Number); else { const paso = parseFloat(extra || '0.5'); for (let t = paso / 2; t < dur; t += paso) ts.push(+t.toFixed(3)); }
    for (const t of ts) { await p0.evaluate(s => window.__seek(s), t); await p0.screenshot({ path: `${muestras}/${nombre}-${String(Math.round(t * 100)).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 74 }); }
    console.log(nombre, '| dur', dur.toFixed(2), '| muestras:', ts.length, '| sonidos:', info.sonidos.length, '| errores:', errores.size ? [...errores] : 'ninguno');
  } else {
    const N = Math.max(1, parseInt(partes)), tam = Math.ceil(total / N), t0 = Date.now();
    const tramo = async (page, a, b, sal) => {
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-maxrate', '3800k', '-bufsize', '7600k', '-pix_fmt', 'yuv420p', '-r', String(fps), '-g', '60', '-video_track_timescale', '15360', sal], { stdio: ['pipe', 'inherit', 'inherit'] }), fin = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
      for (let f = a; f < b; f++) { await page.evaluate(s => window.__seek(s), f / fps); const buf = await page.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); await fin;
    };
    const segs = [], tareas = []; for (let i = 0; i < N; i++) { const a = i * tam, b = Math.min(total, a + tam); if (a >= b) break; const s = salida.replace(/\.mp4$/, `.p${i}.mp4`); segs.push(s); tareas.push((async () => tramo(i ? await abre() : p0, a, b, s))()); }
    await Promise.all(tareas);
    if (segs.length === 1) fs.renameSync(segs[0], salida); else { const l = salida + '.txt'; fs.writeFileSync(l, segs.map(s => `file '${path.resolve(s)}'`).join('\n')); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', l, '-c', 'copy', '-movflags', '+faststart', salida]); segs.concat(l).forEach(s => fs.unlinkSync(s)); }
    console.log(nombre, '->', salida, `(${total} cuadros en ${((Date.now() - t0) / 1000).toFixed(0)} s, ${(fs.statSync(salida).size / 1048576).toFixed(1)} MB) errores:`, errores.size ? [...errores] : 'ninguno');
  }
  await browser.close();
})().catch(e => { console.error(String(e.message || e).slice(0, 1500)); process.exit(1); });
