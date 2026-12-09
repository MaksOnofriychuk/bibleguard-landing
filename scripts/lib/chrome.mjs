// A small headless Chrome driver over the DevTools protocol, for the image scripts in scripts/.
// It uses the installed Google Chrome and Node's built-in WebSocket, so the repo needs no browser package.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/** Starts one headless Chrome with a throwaway profile and opens a page; close() removes both. */
export async function openPage() {
  const profile = mkdtempSync(join(tmpdir(), 'bg-chrome-'));
  const proc = spawn(
    CHROME,
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
  // Chrome prints its DevTools WebSocket URL on stderr once it listens.
  const wsUrl = await new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(new Error(`Chrome did not start:\n${log}`)), 20000);
    proc.stderr.on('data', (d) => {
      log += d;
      const m = log.match(/ws:\/\/\S+/);
      if (m) {
        clearTimeout(timer);
        resolve(m[0]);
      }
    });
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));

  let seq = 0;
  const pending = new Map();
  const events = new Set();
  ws.addEventListener('message', ({ data }) => {
    const m = JSON.parse(data);
    const p = m.id && pending.get(m.id);
    if (p) {
      pending.delete(m.id);
      m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
    } else events.forEach((fn) => fn(m));
  });
  const call = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });

  const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => call(method, params, sessionId);
  await send('Page.enable');

  const page = {
    /** Sets a fixed CSS-pixel viewport at device scale 1. */
    size: (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }),
    /** Loads a URL or HTML and waits for the load event and the web fonts. */
    async open(url) {
      const loaded = new Promise((resolve) => {
        const on = (m) => {
          if (m.method === 'Page.loadEventFired' && m.sessionId === sessionId) {
            events.delete(on);
            resolve();
          }
        };
        events.add(on);
      });
      await send('Page.navigate', { url });
      await loaded;
      await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
    },
    async evaluate(expression) {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
      return r.result.value;
    },
    /** Saves the viewport as a PNG. */
    async screenshot(path) {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(path, Buffer.from(data, 'base64'));
    },
  };

  const close = async () => {
    await call('Browser.close').catch(() => {});
    proc.kill();
    await Promise.race([new Promise((r) => proc.once('exit', r)), new Promise((r) => setTimeout(r, 2000))]);
    rmSync(profile, { recursive: true, force: true });
  };
  return { page, close };
}
