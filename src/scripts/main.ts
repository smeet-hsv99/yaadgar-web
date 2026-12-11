// Small extras only. Every page works fully without JavaScript.

const root = document.documentElement;
root.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: ignore */
    }
    paintThemeButton();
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
  };
  menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

// ---------- Scroll reveal ----------
const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
if (revealItems.length && 'IntersectionObserver' in window && !reduceMotion) {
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

// ---------- Header shadow + Back to top ----------
const header = document.querySelector<HTMLElement>('.site-header');
const toTop = document.querySelector<HTMLButtonElement>('.to-top');
if (toTop) toTop.hidden = false;

const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 8);
  toTop?.classList.toggle('show', y > 500);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
});

// ---------- Current year ----------
const year = document.querySelector('.year');
if (year) year.textContent = String(new Date().getFullYear());
