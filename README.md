# SOC Plumbers website

A static, SEO-oriented website for SOC Plumbers, a plumbing business serving Nevada.
Built with the `design-taste-frontend` skill in `skills/design-taste-frontend`.

## Build

```powershell
node scripts/build.mjs
node scripts/pack.mjs
```

The build writes every page, `sitemap.xml`, and `robots.txt` to the project root.
Pages use clean folder URLs (`/services/drain-cleaning/`), so the built output can be
served as-is by any static host.

`node scripts/pack.mjs` then copies only the uploadable files into `dist/`. Upload the
**contents of `dist/`**, not the project root.

Preview locally:

```powershell
node scripts/serve.mjs
```

Then open <http://localhost:4173>. Set `PORT` to use another port. To preview the upload
folder itself, run the same server from inside `dist/`:

```powershell
cd dist
$env:PORT=4180
node ..\scripts\serve.mjs
```

Then open <http://localhost:4180>.

## What to upload and what to leave out

Upload `dist/` only. It is 76 files and about 3.5 MB. It contains:

| Keep | Why |
| --- | --- |
| `index.html`, `404.html` | Pages |
| `about/`, `contact/`, `credits/`, `privacy/`, `services/`, `terms/`, `thank-you/` | Clean-URL route folders, each with an `index.html` |
| `sitemap.xml`, `robots.txt` | Search-engine files |
| `assets/site.css`, `assets/site.js` | The site's own styles and scripts |
| `assets/system.css`, `assets/system.js` | Shared base styles and behaviour |
| `assets/backgrounds/backgrounds.css` | Ground and surface styles |
| `assets/icons/icon.css` | Icon styles |
| `assets/layout/layout.css`, `assets/layout/layout.js` | Layout and hero behaviour |
| `assets/motion/motion.css`, `assets/motion/motion.js` | Motion styles and helpers |
| `assets/ui/cards.css`, `assets/ui/ui.js` | Card styles and the loop helper |
| `assets/favicon.svg` | Browser tab icon |
| `assets/img/` | Every photograph and social-share image |

Do **not** upload:

| Leave out | Why |
| --- | --- |
| `src/` | Source templates; the build has already written the pages |
| `scripts/` | Build, preview, audit, and pack tools |
| `skills/` | The design skill and its examples (about 35 MB) |
| `node_modules/` | Local tooling only (about 13 MB) |
| `.shots/` | Screenshots and scratch scripts (about 45 MB) |
| `.taste-skill/` | Design-gate state and check history |
| `README.md`, `package.json`, `package-lock.json` | Project documents, not website files |

Some hosts ask for a **publish directory**: point them at `dist`. Others ask you to
upload files: upload the files *inside* `dist/`, not the `dist` folder itself.

Before a public launch, replace the placeholder domain and email, then rebuild and pack:

1. Change `baseUrl` in `scripts/build.mjs` from `https://socplumbers.example` to the real
   domain. This fixes the canonical tags, Open Graph URLs, `sitemap.xml`, and `robots.txt`.
2. Change `hello@socplumbers.example` in `src/pages/contact.html` and
   `src/partials/footer.html` to the real email.
3. Run `node scripts/build.mjs` and `node scripts/pack.mjs` again.
4. Upload the new contents of `dist/`.

The `assets/img/` folder keeps every photograph, including the social-share images. The
Google Maps embed on the home page loads from `google.com`, so the host needs no map key.

The rest of `assets/` is also not uploaded: `photos/`, `objects/`, `scenes/`, `moments/`,
`components/`, `effects/`, `diagrams/`, most of `icons/`, most of `ui/`, and the sample
files in `layout/`. They belong to the design kit, not to this site. `pack.mjs` already
copies only the files above.

> **Do not open the built files with `file://` (double-clicking `index.html`).** The site
> uses clean folder URLs (`./services/drain-cleaning/`), and only a web server resolves
> `/services/drain-cleaning/` to `services/drain-cleaning/index.html`. Opened as a file,
> the browser shows the folder's directory listing instead of the page. Any static host
> (Netlify, Vercel, GitHub Pages, Cloudflare Pages, nginx, Apache) resolves these URLs
> automatically because each route is a folder containing `index.html`.

## Pages

| URL | Source |
| --- | --- |
| `/` | `src/pages/home.html` |
| `/services/` | `src/pages/services.html` |
| `/services/emergency-plumbing/` | `src/pages/service.html` + build data |
| `/services/leak-detection-repair/` | `src/pages/service.html` + build data |
| `/services/drain-cleaning/` | `src/pages/service.html` + build data |
| `/services/water-heater-repair-installation/` | `src/pages/service.html` + build data |
| `/services/bathroom-kitchen-plumbing/` | `src/pages/service.html` + build data |
| `/services/pipe-repair-repiping/` | `src/pages/service.html` + build data |
| `/about/` | `src/pages/about.html` |
| `/contact/` | `src/pages/contact.html` |
| `/privacy/` | `src/pages/privacy.html` |
| `/terms/` | `src/pages/terms.html` |
| `/credits/` | `src/pages/credits.html` |
| `/thank-you/` | `src/pages/thank-you.html` (noindex) |
| `/404.html` | `src/pages/404.html` (noindex) |

Shared shells: `src/layout.html`, `src/partials/header.html`, `src/partials/footer.html`.
Page-specific additions: `assets/site.css`.

## Adding content

Sections are built and the first-pass copy is written. Each block still carries a
`data-content-slot="..."` marker so it is easy to find and edit. For example:

```html
<div data-content-slot="about">
  <p>We're a Nevada plumbing crew. We fix leaks, clear drains, and keep water heaters running.</p>
</div>
```

Edit the copy in `src/pages/`, then rebuild. Service-page copy is shared by all six
services through `src/pages/service.html`. Service-specific text is set in the
`services` array in `scripts/build.mjs`: `h1`, `lead`, `title`, `description`, the
`overview` paragraphs, the `when` answer, and the photographs.

## Placeholders to replace before launch

- Domain: `https://socplumbers.example` (canonical tags, Open Graph, `sitemap.xml`,
  `robots.txt`). Search `scripts/build.mjs` for `baseUrl`.
- Email: `hello@socplumbers.example` (contact page form action and email links).
- Business details: phone number, street address, opening hours, licence details, and
  any emergency-call information. Add them to the contact page business-details card
  and the home-page footer.
- Service area: only **Nevada** is stated. Add the cities, neighbourhoods, and ZIP codes
  actually served. Do not invent a city. The home-page map is a Google Maps embed of the
  whole state; point it at the real service area when the city list is confirmed.
- Privacy policy and website terms: shells only; add reviewed legal copy.
- Forms: the contact form currently opens the visitor's mail app (`mailto:`). Point it
  at the real form endpoint when one exists and keep `/thank-you/` as the success page.
- Reviews: the home-page `#reviews` band uses written stand-in quotes. Replace them with
  real, verifiable client reviews (and keep the permission to publish them). Do **not**
  add `Review` or `AggregateRating` schema until the reviews are real; invented reviews
  published as fact are a legal and trust risk.

## Photographs

The photographs are Wikimedia Commons stand-ins, not SOC Plumbers' own work. They are
credited at `/credits/`. Replace each with a photograph the business owns or has
licensed, then update `assets/img/credits.json` and rebuild.

| File | Stand-in subject | Where it appears | Replace with |
| --- | --- | --- | --- |
| `photo-f194443098` | Hands on a tank water heater | Home hero, services hub hero, water heater overview | SOC Plumbers technician at work |
| `photo-f198938023` | Brass valves and supply pipes | Emergency hero, pipe hero, leak overview, home services section | Valves or pipework on a SOC Plumbers job |
| `photo-f8267150` | Drain cleaning machine | Drain hero, emergency overview | Drain machine or drain work |
| `photo-f160020488` | PVC pipes under a sink | Leak hero, drain overview, pipe overview | Under-sink repair or repipe |
| `photo-f197019690` | Hands wiring a water heater | Water heater hero, about hero | Water heater service |
| `photo-f128510150` | Bathroom vanity and splashback | Bathroom hero, nav menu card, home reviews band | Completed bathroom |
| `photo-f128081579` | Renovated bathroom | Bathroom overview, home about section | Completed bathroom |
| `photo-f112862792` | Street drain work | Emergency service card on the services hub | Crew or drain work |
| `photo-f163885187` | Renovated bathroom | Footer close on every page | A wide SOC Plumbers job photograph |

Image widths and `srcset` entries are set in `scripts/build.mjs` and the partials. Keep
the same aspect ratios when swapping files, or update the `width` and `height`
attributes at the same time.

## SEO notes

- One `h1` per page; service pages carry `Service` and `BreadcrumbList` JSON-LD.
- Home carries `Plumber` and `WebSite` JSON-LD. Business fields that are not known yet
  (telephone, address, opening hours) are intentionally omitted.
- `sitemap.xml` excludes `/thank-you/` and `/404.html`.
- `robots.txt` disallows `/thank-you/`.
- Canonicals and Open Graph URLs use the placeholder domain until the real one is set.

## Design gate

The skill's gate was run against the built site after the copy pass. It still fails on
design work that the copy alone cannot supply: the `no-visual`, `empty-area`/`sparse`,
`text-only`, and `moment-none` checks on `#process`, `#service-area`, `#questions`, and
the page as a whole; the section rhythm those short sections break; and the missing
business photography and service cities. Do not treat the site as a passing design gate
until those are added.

Two home-page choices also depart from the gate on purpose, at the client's request:

- The home hero is at least `76svh` (`82svh` on tablet and phone, `32svh` hero photo on
  a phone) and grows with its words so nothing spills into the reviews band, so the top
  of `#reviews` shows on load. The gate's `hero-screen` and `hero-fill` checks want a
  full-screen hero with nothing below it.
- The reviews rise in on scroll (`assets/site.js`, `.has-reveal` in `assets/site.css`).
  The gate's `scroll-reveal` check wants content at rest; `prefers-reduced-motion` is
  honoured and the section is visible without JavaScript.

Re-run after the photography, service cities, and moment are added:

```powershell
node skills/design-taste-frontend/scripts/gate.mjs
```

