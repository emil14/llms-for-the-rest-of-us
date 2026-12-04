// Records the 3D die from lesson 5: a slow turn, then a few rolls.
// Usage: node promo/record-die.mjs /tmp/gifwork/die http://localhost:4322/lessons/05-roll-the-dice/
// Then build the GIF from OUT/frames.txt (see the ffmpeg line printed at the end).
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';

const OUT = process.argv[2], URL_ = process.argv[3];
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=9334', '--user-data-dir=/tmp/gifwork/profile-die', '--window-size=900,900', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch('http://127.0.0.1:9334/json')).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Emulation.setDeviceMetricsOverride', { width: 760, height: 1000, deviceScaleFactor: 2, mobile: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
await send('Page.enable');
await send('Page.navigate', { url: URL_ });
await sleep(1500);
// Open every step of the lesson so the die is visible.
await ev(`localStorage.setItem('solved:' + location.pathname, '1'); location.reload(); 1`);
await sleep(2500);

const die = `document.querySelector('.sampling-object[data-shape=die]')`;
await ev(`(()=>{const d=${die}; d.scrollIntoView({block:'center'}); return 1})()`);
await sleep(400);
const clip = await ev(`(()=>{const r=${die}.getBoundingClientRect(); return {x:r.left-24, y:r.top+scrollY-16, width:r.width+48, height:r.height+32, scale:1}})()`);

let n = 0; const times = [];
const shot = async () => {
  const r = await send('Page.captureScreenshot', { format: 'png', clip, captureBeyondViewport: true });
  times.push(Date.now());
  writeFileSync(`${OUT}/f${String(n++).padStart(4, '0')}.png`, Buffer.from(r.result.data, 'base64'));
};
const key = (k) => ev(`(()=>{${die}.querySelector('.scene').dispatchEvent(new KeyboardEvent('keydown',{key:'${k}',bubbles:true})); return 1})()`);

for (let k = 0; k < 6; k++) { await shot(); await sleep(80); }
// One full turn to the right, tilting a little on the way, so both `cat` faces show.
for (let s = 0; s < 63; s++) {
  await key('ArrowRight');
  if (s % 16 === 8) await key(s < 32 ? 'ArrowDown' : 'ArrowUp');
  await shot();
}
for (let k = 0; k < 6; k++) { await shot(); await sleep(80); }

for (let roll = 0; roll < 3; roll++) {
  await ev(`(()=>{${die}.querySelector('[data-roll="1"]').click(); return 1})()`);
  const t0 = Date.now();
  while (Date.now() - t0 < 900) await shot();
  for (let k = 0; k < 10; k++) { await shot(); await sleep(80); }
}
console.log('frames', n, await ev(`${die}.querySelector('output').textContent`));

// Frame durations from real capture times, for ffmpeg's concat demuxer.
const lines = [];
for (let i = 0; i < n; i++) {
  const dur = i < n - 1 ? (times[i + 1] - times[i]) / 1000 : 1.5;
  lines.push(`file 'f${String(i).padStart(4, '0')}.png'`, `duration ${Math.max(dur, 0.04).toFixed(3)}`);
}
lines.push(`file 'f${String(n - 1).padStart(4, '0')}.png'`);
writeFileSync(`${OUT}/frames.txt`, lines.join('\n') + '\n');
ws.close(); chrome.kill();
