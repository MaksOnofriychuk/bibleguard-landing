// Header and footer behaviour: theme switching, the language menu and the mobile menu.
// The listeners are delegated on document and registered once, so they survive the router's page swaps.

type Pref = 'system' | 'light' | 'dark';

const root = document.documentElement;
const mq = matchMedia('(prefers-color-scheme: dark)');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function readPref(): Pref {
  try {
    const v = localStorage.getItem('theme');
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

function applyPref(pref: Pref) {
  try {
    if (pref === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', pref);
  } catch {
    // Storage can be blocked (private mode, policies); the choice then lasts for this page only.
  }
  root.dataset.themePref = pref;
  root.dataset.theme = pref === 'dark' || (pref === 'system' && mq.matches) ? 'dark' : 'light';
  syncSeg();
}

function syncSeg() {
  const pref = (root.dataset.themePref as Pref) || readPref();
  document.querySelectorAll<HTMLButtonElement>('[data-theme-set]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.themeSet === pref));
  });
}

/** Switches the theme with the new one drawn as a circle growing from the button that was pressed. */
function switchTheme(pref: Pref, from: Element) {
  const before = root.dataset.theme;
  const nextTheme = pref === 'dark' || (pref === 'system' && mq.matches) ? 'dark' : 'light';
  if (!document.startViewTransition || reduced() || before === nextTheme) {
    applyPref(pref);
    return;
  }
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theme-vt');
  const vt = document.startViewTransition(() => applyPref(pref));
  vt.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
  vt.finished.finally(() => root.classList.remove('theme-vt'));
}

function setMenu(open: boolean) {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
  const nav = document.querySelector<HTMLElement>('[data-mobile-nav]');
  if (!btn || !nav) return;
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', (open ? btn.dataset.labelClose : btn.dataset.labelOpen) ?? '');
  nav.classList.toggle('open', open);
}

// Registered once per page lifetime: a second copy (a dev hot reload re-running this module) would
// handle each click twice and flip the theme straight back.
const w = window as Window & { __bgUI?: boolean };
if (!w.__bgUI) {
  w.__bgUI = true;
  register();
}

function register() {
  document.addEventListener('click', (e) => {
    const t = e.target as Element | null;
    if (!t) return;

    const toggle = t.closest('[data-theme-toggle]');
    if (toggle) {
      switchTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', toggle);
      return;
    }
    const set = t.closest<HTMLElement>('[data-theme-set]');
    if (set) {
      switchTheme(set.dataset.themeSet as Pref, set);
      return;
    }
    const menuBtn = t.closest('[data-menu-btn]');
    if (menuBtn) {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
      return;
    }
    if (t.closest('[data-mobile-nav] a')) setMenu(false);

    // A click outside the open language menu closes it.
    document.querySelectorAll<HTMLDetailsElement>('details[data-lang][open]').forEach((d) => {
      if (!d.contains(t)) d.open = false;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll<HTMLDetailsElement>('details[data-lang][open]').forEach((d) => {
      d.open = false;
      d.querySelector('summary')?.focus();
    });
    setMenu(false);
  });

  document.addEventListener('astro:page-load', () => {
    syncSeg();
    setMenu(false);
  });
}
