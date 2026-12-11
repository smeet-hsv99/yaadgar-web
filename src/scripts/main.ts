// Small extras only. Every page works fully without JavaScript.

const root = document.documentElement;
root.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- Light / dark toggle (choice kept in this browser only) ----------
const themeBtn = document.querySelector<HTMLButtonElement>('.theme-toggle');

function isDark(): boolean {
  const t = root.getAttribute('data-theme');
  if (t) return t === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function paintThemeButton(): void {
  if (!themeBtn) return;
  const dark = isDark();
  themeBtn.textContent = dark ? '☀' : '☾';
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeBtn.title = dark ? 'Light mode' : 'Dark mode';
}

if (themeBtn) {
  themeBtn.hidden = false;
  paintThemeButton();
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    const apply = () => {
      root.setAttribute('data-theme', next);
      paintThemeButton();
    };
    // Smooth colour cross-fade where the browser supports it.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduceMotion) doc.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: ignore */
    }
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintThemeButton);
}

// ---------- Mobile menu ----------
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.getElementById('site-nav');

if (menuBtn && nav) {
  menuBtn.hidden = false;
  const setOpen = (open: boolean) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

// ---------- Text pages: reveal headings, tables, FAQ and boxes as you scroll ----------
document
  .querySelectorAll<HTMLElement>('.prose > h2, .prose > .table-wrap, .prose > .callout, .prose > .toc, .prose details')
  .forEach((el) => el.classList.add('reveal'));

// ---------- Scroll reveal ----------
const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
if (revealItems.length && 'IntersectionObserver' in window) {
  root.classList.add('reveal-ready');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('in');
          io.unobserve(el);
          // Once revealed, drop the stagger delay so hover effects react at once.
          window.setTimeout(() => el.classList.add('done'), 1200);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  revealItems.forEach((el) => io.observe(el));
}

// ---------- 3D tilt + glow that follows the mouse (cards and previews) ----------
if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 8;
    let frame = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
        el.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
        el.classList.add('tilting');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      el.classList.remove('tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// ---------- Spotlight glow that follows the mouse (feature cards) ----------
if (finePointer) {
  document.querySelectorAll<HTMLElement>('[data-glow]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// ---------- Header shadow, scroll progress bar, Back to top ring ----------
const header = document.querySelector<HTMLElement>('.site-header');
const progress = document.querySelector<HTMLElement>('.scroll-progress');
const toTop = document.querySelector<HTMLButtonElement>('.to-top');
const ring = toTop?.querySelector<SVGCircleElement>('.ring-fg');
if (toTop) toTop.hidden = false;

let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(y / max, 1) : 0;
  header?.classList.toggle('scrolled', y > 8);
  if (progress) progress.style.transform = `scaleX(${p})`;
  toTop?.classList.toggle('show', y > 500);
  if (ring) ring.style.strokeDashoffset = String(100 - p * 100);
};
onScroll();
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
window.addEventListener('resize', onScroll, { passive: true });

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
});

// ---------- Current year ----------
const year = document.querySelector('.year');
if (year) year.textContent = String(new Date().getFullYear());
