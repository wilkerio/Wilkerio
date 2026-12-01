import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const AQUI = dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.split('=')[1] : d; };
const lang = arg('lang','pt'), FPS = +arg('fps', 12), port = +arg('port', 9411), out = join(AQUI, 'frames-' + lang);
const server = http.createServer((req, res) => { const p = join(AQUI, 'index.html'); res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(readFileSync(p)); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/?lang=${lang}`;
const proc = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--hide-scrollbars',`--remote-debugging-port=${port}`,`--user-data-dir=${mkdtempSync(join(tmpdir(),'cdp-'))}`,'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let alvos; for (let i = 0; i < 60; i++) { try { alvos = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(alvos.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1584, height: 396, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
for (let i = 0; i < 120; i++) { const r = await send('Runtime.evaluate', { expression: 'window.__ready===true' }); if (r.result && r.result.result.value) break; await sleep(500); }
const dur = (await send('Runtime.evaluate', { expression: 'window.DUR' })).result.result.value;
mkdirSync(out, { recursive: true });
const times = arg('times') ? arg('times').split(',').map(Number) : Array.from({length: Math.round(dur*FPS)}, (_, n) => n / FPS);
let k = 0;
for (const t of times) {
  await send('Runtime.evaluate', { expression: `window.renderAt(${t})` });
  const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1584, height: 396, scale: 1 } });
  writeFileSync(join(out, arg('times') ? 't' + t + '.png' : 'f' + String(k).padStart(3, '0') + '.png'), Buffer.from(r.result.data, 'base64')); k++;
}
console.log('ok', k); ws.close(); proc.kill(); server.close(); process.exit(0);
