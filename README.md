# DreamForge Engineering — website

Static site. No build step: every file here is served as-is.

| Path | Purpose |
|---|---|
| `index.html` | Home |
| `services.html` `portfolio.html` `about.html` `contact.html` | Inner pages |
| `styles.css` | Single stylesheet for all pages |
| `script.js` | Mobile nav, portfolio filters, quote-form mailto |
| `portfolio.html` | Project index — one card per project, links into `projects/` |
| `projects/<slug>/index.html` | One project page: lead shot, write-up, spec tags, full gallery |
| `projects/<slug>/*.webp` | That project's renders, beside its page |
| `team/` | Headshots (WebP) used in the About page's Key People section |
| `.nojekyll` | Tells GitHub Pages to serve files verbatim |

## Publishing (GitHub Pages)

Settings → Pages → Build and deployment → Source: **Deploy from a branch**,
branch `main`, folder `/ (root)`. Live within a minute or two at
`https://<user>.github.io/<repo>/`.

### Custom domain

Add a file named `CNAME` at the repo root containing only the domain
(e.g. `dreamforge-eng.com`), then point the domain's DNS at GitHub:

- apex domain: four `A` records → `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`
- `www` subdomain: one `CNAME` record → `<user>.github.io`

Then tick **Enforce HTTPS** in Settings → Pages.

## Adding a portfolio project

1. Make `projects/<new-slug>/` and drop the renders in, named `<thing>-view-01.webp`
   upward (WebP, max 1200 px, quality ~72). Convert with:
   `magick in.jpg -resize '1200x1200>' -quality 72 -strip out.webp`
2. Copy an existing `projects/<slug>/index.html` into the new folder and edit:
   `<title>`, the meta description, the `<h1>`, the lead `.project-shot` image,
   the `.project-body` copy, the `.fp-tags` chips, and the `.fp-images` gallery
   (one `<span class="lb"><img ...></span>` per render, with real alt text).
   Image paths are bare filenames — the page sits in the same folder.
3. Fix the `.projectnav` prev/next links in the new page, and in the two pages it
   now sits between.
4. Add a card to the `.pgrid` in `portfolio.html`, pointing at `projects/<new-slug>/`.

Source renders live outside the repo (keep the originals in your own archive;
`Source Files/` is gitignored). Nothing is generated or built — edit the HTML directly and push.
