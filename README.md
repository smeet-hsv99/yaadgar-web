# Yaadgar website

The official website for **Yaadgar**, a free Android app that helps you remember birthdays, anniversaries, meetings and festivals. It has reminders, alarms, a Hindu (Panchang) calendar and ready-to-send wishes, in English, Gujarati and Hindi.

Built with [Astro](https://astro.build) and hosted on GitHub Pages.

**Live site:** https://smeet-hsv99.github.io/yaadgar-web/

| Page | Link |
|---|---|
| Home | https://smeet-hsv99.github.io/yaadgar-web/ |
| Privacy Policy | https://smeet-hsv99.github.io/yaadgar-web/privacy-policy/ |
| Terms of Use | https://smeet-hsv99.github.io/yaadgar-web/terms/ |
| Support | https://smeet-hsv99.github.io/yaadgar-web/support/ |

## Run it on your computer

Needs Node.js 22.12 or newer.

```bash
npm install        # once
npm run dev        # live preview at http://localhost:4321/yaadgar-web/
npm run build      # type-check + build into dist/
npm run preview    # preview the built site
```

## Folder structure

```
yaadgar-web/
├── .github/workflows/deploy.yml   Builds and publishes to GitHub Pages on every push to master
├── astro.config.mjs               Site URL and base path (/yaadgar-web)
├── public/                        Copied as-is: favicons, og-image, logo, site.webmanifest
├── src/
│   ├── config/site.ts             ★ All site details: name, email, maker, version, menu, sitemap
│   ├── data/content.ts            Home page features, privacy points, FAQ
│   ├── layouts/                   BaseLayout (head, SEO, header, footer), PageLayout (text pages)
│   ├── components/                Header, Footer, FeatureCard, BackToTop
│   ├── pages/                     index, privacy-policy, terms, support, 404, sitemap.xml, robots.txt
│   ├── scripts/main.ts            Theme button, mobile menu, scroll reveal, back to top
│   ├── styles/global.css          Colours, light/dark mode, shared styles
│   └── assets/                    Images that Astro optimises (app icon, previews)
└── package.json
```

## How to edit

- **Email, maker, version, Play Store "Coming soon" badge:** change `src/config/site.ts`. Every page updates.
- **Privacy Policy or Terms text:** edit `src/pages/privacy-policy.astro` or `src/pages/terms.astro`, then update `legalUpdated` in `src/config/site.ts`. Keep the text the same as the policy inside the app.
- **Features or FAQ:** edit `src/data/content.ts`.
- **Google Search Console:** put the HTML-tag code in `googleSiteVerification` in `src/config/site.ts`.
- **New page:** add a file in `src/pages/`, then add it to `NAV` and `SITEMAP_PAGES` in `src/config/site.ts`.
- Work on the `dev` branch. Merge into `master` to publish; GitHub Actions builds and deploys in 1–3 minutes.
- The site uses no cookies, no analytics and no trackers, and works with JavaScript turned off.

## Made by

Viberaksha · viberakshainfo@gmail.com
