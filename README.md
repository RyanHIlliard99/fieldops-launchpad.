# FieldOps Launchpad

A free, mobile-first setup wizard and directory for independent 1099 field inspectors, mobile notaries and route contractors. It's built with React 18, Vite 5 and Tailwind CSS 3. It has no backend: all progress, the state picker, notes and the field-kit checklist are saved in the browser's `localStorage`.

## Project layout

```
fieldops-launchpad/
├── index.html
├── .env               ← your live site URL (for link previews)
├── public/            ← app icons, link-preview image, PWA manifest, offline service worker
├── scripts/
│   └── check-links.mjs ← tests every URL in config.js
├── src/
│   ├── config.js      ← ALL links, content, vendors, email + analytics settings (edit this)
│   ├── App.jsx        ← UI (you shouldn't need to touch this to change links)
│   ├── analytics.js   ← Plausible / Umami / GA4 wrapper + click tracking
│   ├── main.jsx
│   └── index.css      ← Tailwind, print styles, sunlight-mode theme
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Swapping in affiliate/referral links

Open `src/config.js` and look for lines marked `// AFFILIATE_URL_HERE`. Replace the `url` value with your tracked link:

```js
found: {
  name: 'Found',
  url: 'https://found.com/?ref=YOURCODE', // AFFILIATE_URL_HERE
  ...
},
```

The cards, buttons and the printed starter sheet all read from this file.

Each January, update `irsMileageRate` and `irsMileageYear` in `SITE` (it's $0.725 for 2026).

When you've confirmed a tool's free tier yourself, set its `verified` field (e.g. `verified: 'Dec 2026'`). A small "Verified" stamp then shows on that tool's card.

## Launch checklist (one-time setup)

1. **Email capture.** Create a free form at formspree.io and paste the form ID into `EMAIL_CAPTURE.formspreeId` in `src/config.js`. The signup box stays hidden until you do. To send the starter sheet automatically, use Formspree's autoresponse, or connect it to Kit (ConvertKit).
2. **Analytics.** Make a free account with Plausible, Umami or Google Analytics 4, then fill in `ANALYTICS.provider` and `ANALYTICS.siteId`. Events tracked: `Outbound Click` (with tool name, so you can see which affiliate links get clicked), `Step Complete`, `Email Signup`, `Print Sheet`, `Calendar Download`.
3. **Link previews.** Set `VITE_SITE_URL=https://your-domain.com` in `.env` (or as an environment variable in Netlify) so Facebook, Reddit and iMessage show the preview card.
4. **Links.** Run `npm run check-links`. "BLOCKED" means the site refuses bots (Adobe, Aspen Grove and MSI do this), so open those by hand. "BROKEN" means fix it.
5. **Offline mode.** The app installs to the home screen and works offline on the normal build. After a big update, bump `VERSION` in `public/sw.js` so phones pick it up quickly.

---

## Preview it right now (pick one)

### A. Fastest: the single-file build (no install)
`fieldops-launchpad-single.html` is the whole app in one file. On a Chromebook, open it from the Files app with Chrome, or drag it into any static host (Netlify Drop: app.netlify.com/drop).

### B. Chromebook Linux terminal (Crostini)
1. Turn on Linux first: **Settings → Advanced → Developers → Linux development environment**.
2. Install Node 20+ if you don't have it:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs unzip
   ```
3. Move the zip into the **Linux files** folder, then:
   ```bash
   unzip fieldops-launchpad.zip && cd fieldops-launchpad
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173` in Chrome. Crostini forwards the port automatically.

### C. Replit
1. Create a new Repl → **Import** → upload the zip (or create a "React (Vite)" Repl and drag the files in, replacing its `src/`).
2. In the Shell: `npm install`, then click **Run** (or `npm run dev`). The dev script already binds to `0.0.0.0`, so the webview works.
3. To deploy: **Deploy → Static**, build command `npm run build`, public directory `dist`.

### D. Claude Code (cloud or terminal)
Unzip it into your working folder and ask: *"run npm install and npm run dev."*

### E. Base44
Base44 builds apps from prompts and doesn't import a Vite project directly. Upload `fieldops-launchpad-single.html` as a static page, or paste `src/config.js` + `src/App.jsx` into a new app and ask Base44 to "use this exact component and config."

## Deploying for free

| Host | Steps |
|---|---|
| **Netlify (this project's host)** | Connected to this GitHub repo; every push to `main` redeploys automatically. Settings live in `netlify.toml`. Netlify's free plan allows commercial use (affiliate links). |
| **Vercel** | Not recommended here: the free Hobby plan is non-commercial only, and affiliate sites need the paid Pro plan. |
| **Anywhere** | `npm run build:single` → upload the single `dist/index.html`. |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Live-reloading dev server on port 5173 |
| `npm run build` | Production build to `dist/` |
| `npm run build:single` | One self-contained `dist/index.html` (JS + CSS inlined) |
| `npm run preview` | Serve the production build locally |
| `npm run check-links` | Check every URL in `config.js` for dead links |

## Before you launch
- Check every free-tier limit and vendor requirement in `config.js` against the provider's current site. These change often.
- Keep the affiliate disclosure in the footer. The FTC expects clear disclosure close to the links.
- The Privacy section in the footer matches what the app does out of the box. If you add other tracking or email tools, update it.
