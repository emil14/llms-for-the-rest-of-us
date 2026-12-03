import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
const OUT = process.argv[2], URL_ = process.argv[3], MODE = process.argv[4] || 'writer';
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=9333', '--user-data-dir=/tmp/gifwork/profile', '--window-size=900,900', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch('http://127.0.0.1:9333/json')).json(); break; } catch { await sleep(200); } }
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: 760, height: 1000, deviceScaleFactor: 2, mobile: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
await send('Page.enable');
await send('Page.navigate', { url: URL_ });
await sleep(2500);
const click = t => ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(t)}); if(!b) return 'missing '+${JSON.stringify(t)}; b.click(); return 'ok'})()`);
for (const t of (MODE === 'pairs' ? ['loss', 'Nobody: the next word is the answer'] : ['parameters', 'cat', '2 of 6'])) { console.log(t, await click(t)); await sleep(400); }
let n = 0; const times = [];
const shot = async () => { const c = await ev(`(()=>{const w=document.querySelector('.writer'); const r=w.getBoundingClientRect(); return {x:r.left-16, y:r.top+scrollY-12, width:r.width+32, height:760}})()`); const clip=c; const r = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 }, captureBeyondViewport: true }); times.push(Date.now()); writeFileSync(`${OUT}/f${String(n++).padStart(4, '0')}.png`, Buffer.from(r.result.data, 'base64')); };
if (MODE === 'writer') {
  await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Write a sentence'); b.scrollIntoView({block:'start'}); window.scrollBy(0,-150); return 1})()`);
  await sleep(500);
  const rect = await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Write a sentence'); const r=b.getBoundingClientRect(); const main=document.querySelector('main')||document.body; const m=main.getBoundingClientRect(); return {x:Math.max(0,r.left-20), y:r.top+window.scrollY-150, w:Math.min(760, m.width)}})()`);
  const clip = { x: rect.x, y: rect.y, width: Math.min(640, 760 - rect.x), height: 760 };
  for (let k = 0; k < 8; k++) await shot(clip);
  for (let s = 0; s < 3; s++) {
    await click('Write a sentence');
    const t0 = Date.now();
    while (Date.now() - t0 < 4500) { await shot(clip); await sleep(60); }
    for (let k = 0; k < 10; k++) await shot(clip);
  }
}
writeFileSync(`${OUT}/times.json`, JSON.stringify(times)); if (MODE === 'pairs') {
  const max = await ev(`document.querySelector('.pair-counts .pos').max`);
  const durs = [];
  const H = await ev(`(()=>{const p=document.querySelector('.pair-counts .pos'); p.value=p.max; p.dispatchEvent(new Event('input')); return document.querySelector('.pair-counts').getBoundingClientRect().height + 24})()`);
  for (let k = 0; k <= Number(max); k++) {
    await ev(`(()=>{const p=document.querySelector('.pair-counts .pos'); p.value=${'${k}'}; p.dispatchEvent(new Event('input')); return 1})()`.replace('${k}', k));
    await sleep(80);
    const c = await ev(`(()=>{const r=document.querySelector('.pair-counts').getBoundingClientRect(); return {x:r.left-16, y:r.top+scrollY-12, width:r.width+32, height:Math.max(r.height,0)+24}})()`);
    const r = await send('Page.captureScreenshot', { format: 'png', clip: { ...c, height: H, scale: 1 }, captureBeyondViewport: true });
    writeFileSync(`${OUT}/p${String(k).padStart(4, '0')}.png`, Buffer.from(r.result.data, 'base64'));
    durs.push(k === 0 ? 1.2 : k === Number(max) ? 3 : 0.7);
  }
  writeFileSync(`${OUT}/durs.json`, JSON.stringify(durs));
}
if (MODE === 'shots') {
  const el = async (sel, file, pad = 16) => { const c = await ev('(()=>{const e=' + sel + '; const r=e.getBoundingClientRect(); return {x:r.left-' + pad + ', y:r.top+scrollY-' + pad + ', width:r.width+' + 2*pad + ', height:r.height+' + 2*pad + '}})()'); console.log(file, JSON.stringify(c)); const r = await send('Page.captureScreenshot', { format: 'png', clip: { ...c, scale: 1 }, captureBeyondViewport: true }); writeFileSync(OUT + '/' + file, Buffer.from(r.result.data, 'base64')); };
  await el("document.querySelector('.dice table')", 'counts.png');
  await click('Roll 60 times'); await sleep(3500);
  const u = await ev(`(()=>{const d=document.querySelector('.dice'); const a=d.querySelector('p.label').getBoundingClientRect(); const t=d.querySelector('[data-tally]').getBoundingClientRect(); return {x:a.left-16, y:a.top+scrollY-16, width:Math.max(a.width,t.width)+32, height:t.bottom-a.top+32}})()`);
  const r2 = await send('Page.captureScreenshot', { format: 'png', clip: { ...u, scale: 1 }, captureBeyondViewport: true }); writeFileSync(OUT + '/dice.png', Buffer.from(r2.result.data, 'base64'));
}
console.log('frames', n, await ev(`[...document.querySelectorAll('[data-list] li')].map(l=>l.textContent).join(' | ')`), await ev(`JSON.stringify({rows: document.querySelectorAll('[data-steps] .step-row').length, top: document.querySelector('[data-steps]').getBoundingClientRect().top, sy: scrollY, ih: innerHeight})`));
ws.close(); chrome.kill();
