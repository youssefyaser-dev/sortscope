import { ALGOS, run, makeData, apply } from './src/sorts.js';
const $ = s => document.querySelector(s), cv = $('#cv'), ctx = cv.getContext('2d');
let algo = 'quick', data = [], steps = [], base = [], pos = 0, playing = false, arr = [], hot = null, done = false;
$('#algos').innerHTML = Object.entries(ALGOS).map(([k, v]) => `<button data-a="${k}" class="${k === algo ? 'on' : ''}">${v.name}</button>`).join('');
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function reset(newData = true) { if (newData) { base = makeData($('#kind').value, +$('#n').value, Math.floor(Math.random() * 1e6)); } steps = run(algo, base).steps; arr = [...base]; pos = 0; hot = null; done = false; playing = false; $('#play').textContent = 'Play'; info(); draw(); }
function info() {
  let c = 0, s = 0, w = 0; for (let i = 0; i < pos; i++) { const t = steps[i].t; if (t === 'cmp') c++; else if (t === 'swap') s++; else w++; }
  $('#sa').textContent = ALGOS[algo].name; $('#sb').textContent = ALGOS[algo].big; $('#sc').textContent = c.toLocaleString(); $('#ss').textContent = s.toLocaleString(); $('#sw').textContent = w.toLocaleString(); $('#sp2').textContent = Math.round(pos / Math.max(1, steps.length) * 100) + '%'; $('#on').textContent = $('#n').value;
}
function size() { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); }
function draw() {
  const W = cv.clientWidth, H = cv.clientHeight, n = arr.length, bw = W / n, max = Math.max(...base, 1); ctx.clearRect(0, 0, W, H);
  const dark = document.documentElement.dataset.theme === 'dark';
  arr.forEach((v, i) => { const h = v / max * (H - 8), x = i * bw; const hue = 205 + v / max * 130; let col = `hsl(${hue} ${dark ? 85 : 78}% ${dark ? 62 : 55}%)`; if (done) col = `hsl(${150 + i / n * 40} 70% ${dark ? 58 : 46}%)`; if (hot && (hot.i === i || hot.j === i)) col = hot.t === 'cmp' ? css('--cmp') : css('--swp'); ctx.fillStyle = col; const r = Math.min(4, bw / 3); ctx.beginPath(); ctx.roundRect(x + Math.min(1.5, bw * .12), H - h, Math.max(1, bw - Math.min(3, bw * .24)), h, [r, r, 0, 0]); ctx.fill(); });
}
function advance(k) { for (let q = 0; q < k && pos < steps.length; q++) { const s = steps[pos++]; apply(arr, s); hot = s; } if (pos >= steps.length) { done = true; hot = null; playing = false; $('#play').textContent = 'Replay'; } info(); draw(); }
function loop() { if (!playing) return; advance(Math.max(1, Math.round(+$('#sp').value * steps.length / 3000))); if (playing) requestAnimationFrame(loop); }
$('#play').onclick = () => { if (done) reset(false); playing = !playing; $('#play').textContent = playing ? 'Pause' : 'Play'; if (playing) loop(); };
$('#step').onclick = () => { playing = false; $('#play').textContent = 'Play'; advance(1); };
$('#reset').onclick = () => reset(true);
$('#kind').onchange = () => reset(true); $('#n').oninput = () => reset(true);
$('#algos').onclick = e => { const b = e.target.closest('button'); if (!b) return; algo = b.dataset.a; document.querySelectorAll('#algos button').forEach(x => x.classList.toggle('on', x === b)); reset(false); };
$('#theme').onclick = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; draw(); };
window.addEventListener('resize', size);
window.__seek = (k) => { arr = [...base]; pos = 0; done = false; advance(k); };
window.__algo = a => document.querySelector(`#algos [data-a=${a}]`).click();
reset(true); size(); window.__ready = true;
