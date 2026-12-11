import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import ffmpegPath from 'ffmpeg-static';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..', '..');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FPS = 30;
const only = process.argv[2] ? [Number(process.argv[2])] : [1, 2, 3, 4];
const sampleOnly = process.argv[3] === 'sample';

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(projectRoot, urlPath);
  if (!file.startsWith(projectRoot) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'],
  defaultViewport: { width: 1280, height: 720, deviceScaleFactor: 1 },
});

const outDir = path.join(here, 'output');
fs.mkdirSync(outDir, { recursive: true });

for (const v of only) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.log(`[v${v}] pageerror:`, e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log(`[v${v}] console:`, m.text()); });
  await page.goto(`http://127.0.0.1:${port}/previews/opening/stage.html?v=${v}`, { waitUntil: 'load' });
  await page.waitForFunction('window.__ready === true', { timeout: 30000 });
  const dur = await page.evaluate(() => window.__dur);
  const total = Math.ceil(dur * FPS);
  const frameDir = path.join(here, 'frames', `v${v}`);
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });

  if (sampleOnly) {
    for (const sec of [0.6, 1.4, 2.2, 2.8, 3.4, dur - 0.05]) {
      await page.evaluate((t) => window.__render(t), sec);
      await page.screenshot({ path: path.join(frameDir, `sample_${sec.toFixed(2)}.png`), type: 'png' });
    }
    console.log(`v${v}: samples done`);
    await page.close();
    continue;
  }

  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.__render(t), i / FPS);
    await page.screenshot({ path: path.join(frameDir, `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 95 });
  }
  const out = path.join(outDir, `opening-${v}.mp4`);
  execFileSync(ffmpegPath, ['-y', '-framerate', String(FPS), '-i', path.join(frameDir, '%04d.jpg'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: 'ignore' });
  console.log(`v${v}: ${total} frames -> ${out}`);
  await page.close();
}

await browser.close();
server.close();
