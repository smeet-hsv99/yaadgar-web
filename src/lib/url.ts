// Links that work under the GitHub Pages project path (/yaadgar-web/).

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Site-relative path -> path with the base, e.g. 'support/' -> '/yaadgar-web/support/'. */
export function url(path = ''): string {
  return BASE + path.replace(/^\/+/, '');
}

/** Site-relative path -> full absolute URL, e.g. for canonical and Open Graph tags. */
export function absoluteUrl(path = ''): string {
  const site = import.meta.env.SITE;
  if (!site) throw new Error('Set `site` in astro.config.mjs');
  return new URL(url(path), site).href;
}

/** True when `path` is the current page (used to highlight the menu). */
export function isCurrent(current: string, path: string): boolean {
  const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return norm(current) === norm(url(path));
}
