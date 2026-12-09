// Scroll and pointer motion for the landing. init() runs on every astro:page-load (the first load and
// each router navigation) and returns nothing to the page: everything it starts is registered in
// `cleanups` and torn down on astro:before-swap, so no observer or timer outlives its page.
//
// Under prefers-reduced-motion the decorative parts (reveal, tilt, parallax, word reveal, ink card and
// reading-phone loops) are skipped and global.css shows their end state. State that carries meaning
// stays on: the header's scrolled state, the active "how it works" step and the TOC highlight.

let cleanups: (() => void)[] = [];
const onCleanup = (fn: () => void) => cleanups.push(fn);

function listen<K extends keyof WindowEventMap>(target: Window, type: K, fn: (e: WindowEventMap[K]) => void): void;
function listen(target: EventTarget, type: string, fn: (e: Event) => void): void;
function listen(target: EventTarget, type: string, fn: (e: Event) => void) {
  target.addEventListener(type, fn, { passive: true });
  onCleanup(() => target.removeEventListener(type, fn));
}

function every(ms: number, fn: () => void) {
  const id = window.setInterval(fn, ms);
  onCleanup(() => clearInterval(id));
}

/** Runs fn at most once per frame. */
function perFrame(fn: () => void) {
  let queued = false;
  let raf = 0;
  onCleanup(() => cancelAnimationFrame(raf));
  return () => {
    if (queued) return;
    queued = true;
    raf = requestAnimationFrame(() => {
      queued = false;
      fn();
    });
  };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Always on ---------- */

function header() {
  const el = document.querySelector<HTMLElement>('[data-header]');
  if (!el) return;
  let last = scrollY;
  const update = perFrame(() => {
    const y = scrollY;
    el.classList.toggle('scrolled', y > 8);
    const menuOpen = document.querySelector('[data-mobile-nav].open');
    const langOpen = document.querySelector('details[data-lang][open]');
    // Hide while reading down the page; show again on any scroll up.
    if (!menuOpen && !langOpen && y > 480 && y > last + 4) el.classList.add('hidden');
    else if (y < last - 4 || y <= 480) el.classList.remove('hidden');
    last = y;
  });
  update();
  listen(window, 'scroll', update);
  onCleanup(() => el.classList.remove('hidden'));
}

function steps() {
  const list = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const phones = [...document.querySelectorAll<HTMLElement>('.how-sticky > .phone')];
  if (!list.length) return;
  const activate = (i: number) => {
    list.forEach((s, j) => s.classList.toggle('active', j === i));
    phones.forEach((p, j) => p.classList.toggle('on', j === i));
  };
  // A step is active while it crosses the middle band of the viewport.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) activate(list.indexOf(e.target as HTMLElement));
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  list.forEach((s) => io.observe(s));
  onCleanup(() => io.disconnect());
}

function tocSpy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"]')];
  if (!links.length) return;
  const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.remove('on'));
        byId.get(e.target.id)?.classList.add('on');
      }
    },
    { rootMargin: '0px 0px -70% 0px' },
  );
  byId.forEach((_, id) => {
    const h = document.getElementById(id);
    if (h) io.observe(h);
  });
  onCleanup(() => io.disconnect());
}

function inkControls() {
  // The ink card's dots and the language list switch the verse by hand, with or without motion.
  const card = document.querySelector<HTMLElement>('[data-ink]');
  if (!card) return;
  const slides = [...card.querySelectorAll<HTMLElement>('.ink-stack > div')];
  const dots = [...card.querySelectorAll<HTMLButtonElement>('.ink-dots button')];
  const items = [...document.querySelectorAll<HTMLElement>('[data-ink-item]')];
  const show = (i: number) => {
    card.dataset.index = String(i);
    slides.forEach((s, j) => {
      s.classList.toggle('on', j === i);
      s.setAttribute('aria-hidden', String(j !== i));
    });
    dots.forEach((d, j) => {
      d.classList.toggle('on', j === i);
      d.setAttribute('aria-pressed', String(j === i));
    });
    items.forEach((it, j) => it.classList.toggle('on', j === i));
  };
  dots.forEach((d, i) => listen(d, 'click', () => show(i)));
  items.forEach((it, i) => {
    listen(it, 'mouseenter', () => show(i));
    listen(it, 'click', () => show(i));
  });
  return { show, count: slides.length, card };
}

/* ---------- Motion only ---------- */

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
  onCleanup(() => io.disconnect());
}

function hero() {
  const el = document.querySelector<HTMLElement>('.hero');
  if (!el) return;
  const onScroll = perFrame(() => {
    if (scrollY < innerHeight * 1.5) el.style.setProperty('--sy', String(Math.round(scrollY)));
  });
  listen(window, 'scroll', onScroll);
  onScroll();

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let px = 0;
  let py = 0;
  const tilt = perFrame(() => {
    el.style.setProperty('--rx', px.toFixed(3));
    el.style.setProperty('--ry', py.toFixed(3));
  });
  listen(el, 'pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const pe = e as PointerEvent;
    px = clamp((pe.clientX - r.left) / r.width, 0, 1) * 2 - 1;
    py = clamp((pe.clientY - r.top) / r.height, 0, 1) * 2 - 1;
    tilt();
  });
  listen(el, 'pointerleave', () => {
    px = 0;
    py = 0;
    tilt();
  });
}

function featureGlow() {
  document.querySelectorAll<HTMLElement>('.feature').forEach((f) => {
    listen(f, 'pointermove', (e) => {
      const r = f.getBoundingClientRect();
      const pe = e as PointerEvent;
      f.style.setProperty('--mx', `${pe.clientX - r.left}px`);
      f.style.setProperty('--my', `${pe.clientY - r.top}px`);
    });
  });
}

function verseWords() {
  const band = document.querySelector<HTMLElement>('.verse-band');
  const words = band ? [...band.querySelectorAll<HTMLElement>('.w')] : [];
  if (!band || !words.length) return;
  // Words light up as the band scrolls from 85% of the viewport to its middle sitting at 45%.
  const update = perFrame(() => {
    const r = band.getBoundingClientRect();
    const vh = innerHeight;
    const p = clamp((vh * 0.85 - r.top) / (vh * 0.4 + r.height / 2));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  });
  update();
  listen(window, 'scroll', update);
  listen(window, 'resize', update);
}

/** Runs fn every ms while el is on screen and the tab is visible. */
function whileVisible(el: Element, ms: number, fn: () => void) {
  let seen = false;
  const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
  io.observe(el);
  onCleanup(() => io.disconnect());
  every(ms, () => {
    if (seen && !document.hidden) fn();
  });
}

function inkRotation(ctl: ReturnType<typeof inkControls>) {
  if (!ctl || ctl.count < 2) return;
  let paused = false;
  listen(ctl.card, 'pointerenter', () => (paused = true));
  listen(ctl.card, 'pointerleave', () => (paused = false));
  whileVisible(ctl.card, 3400, () => {
    if (paused) return;
    ctl.show((Number(ctl.card.dataset.index ?? 0) + 1) % ctl.count);
  });
}

function readingPhones() {
  document.querySelectorAll<HTMLElement>('.phone[data-live][data-screen="reading"]').forEach((phone) => {
    const verses = [...phone.querySelectorAll<HTMLElement>('.rd-verse')];
    const count = phone.querySelector<HTMLElement>('.rd-count');
    const template = count?.dataset.template ?? '';
    const total = Number(count?.dataset.total) || 10;
    let done = Math.min(3, total);
    const render = () => {
      phone.style.setProperty('--p', String(done / total));
      if (count) count.textContent = template.replace('{done}', String(done)).replace('{total}', String(total));
      verses.forEach((v, i) => v.classList.toggle('on', i === done % verses.length));
    };
    render();
    whileVisible(phone, 2600, () => {
      done = done >= total ? 1 : done + 1;
      render();
    });
  });
}

function init() {
  const ctl = inkControls();
  header();
  steps();
  tocSpy();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  reveal();
  hero();
  featureGlow();
  verseWords();
  inkRotation(ctl);
  readingPhones();
}

function cleanup() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
}

// Registered once per page lifetime, for the same reason as in ui.ts.
const w = window as Window & { __bgMotion?: boolean };
if (!w.__bgMotion) {
  w.__bgMotion = true;
  document.addEventListener('astro:page-load', () => {
    cleanup();
    init();
  });
  document.addEventListener('astro:before-swap', cleanup);
}
