# African Bamboo — Reconstructed Website Project

Editorial, documentary-led web platform for **African Bamboo**, reconstructed into a clean, modular, zero-build-step codebase separating markup, styles, application logic, structured copy, and media manifests.

## Project Structure

```text
ABp/
├── index.html                           # Clean HTML shell (SEO/OG meta, SVG favicon, fonts, drawers)
├── README.md                            # Project documentation & local run instructions
├── CONTENT_CHECKLIST.md                 # Pre-launch checklist of placeholders & pending assets
├── assets/
│   ├── styles.css                       # Self-contained CSS core (no Tailwind CDN needed)
│   ├── app.js                           # Modular router, renderers, carousels, persistent media swapper
│   └── images/
│       └── PLACEHOLDERS.md              # Manifest of all 36 photo slots & recommended specs
├── data/
│   ├── site-content.json                # All verbatim copy, team, partners, projects, articles & news
│   └── media-slots.json                 # All 36 photography slot keys & current URLs
└── routes/
    ├── our-approach.html                # Redirect shim -> ../index.html#approach
    ├── solution-01-agroforestry.html    # Redirect shim -> ../index.html#solutions/1
    ├── solution-02-biofertilizer.html   # Redirect shim -> ../index.html#solutions/2
    ├── solution-03-biocomposites.html   # Redirect shim -> ../index.html#solutions/3
    ├── our-projects.html                # Redirect shim -> ../index.html#projects
    ├── about-us.html                    # Redirect shim -> ../index.html#about
    ├── insights.html                    # Redirect shim -> ../index.html#insights
    ├── cop-32.html                      # Redirect shim -> ../index.html#cop32
    └── contact-us.html                  # Redirect shim -> ../index.html#contact
```

> The original single-file prototype (`african_bamboo_nature_based_economies_in_the_eastern_afromontane_arc.html`) and `project_readme.md` are preserved untouched as backups.

## Running Locally

Because `assets/app.js` loads `data/site-content.json` and `data/media-slots.json` via `fetch()`, serve the folder over HTTP:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Key Improvements Over the Original Single-File Prototype

- **Removed unused Tailwind CDN**: Zero utility classes were used in the markup; dropping the unused script removes a ~100 KB external payload and a broken deferred config block.
- **Data separated into strict JSON**: Ready for direct consumption by Next.js App Router, Astro, or a headless CMS (`data/site-content.json` & `data/media-slots.json`).
- **Persistent Media Slots drawer**: Swapped photo URLs now persist in `localStorage`, show a `Custom` badge, offer per-slot `Reset` / `Reset all`, and include one-click **Export JSON** to save an updated `media-slots.json`.
- **Dynamic per-route SEO metadata**: Unique `<title>` and `<meta name="description">` per route, plus Open Graph / Twitter Card tags in `index.html`.
- **Motion & accessibility polish**: Added skip-to-content link, `:focus-visible` outlines, subtle route transition fade & top progress hairline, `IntersectionObserver` scroll reveals, keyboard arrow navigation (`←` / `→`) on peek carousels, leak-free mouseup listener cleanup, and full `prefers-reduced-motion` support.
- **Persistent announcement bar dismissal**: Dismissing the COP32 ribbon is remembered in `localStorage`.

## Next Steps

- Supply real African Bamboo field/factory photos via `assets/images/` and `data/media-slots.json`.
- Resolve every item in `CONTENT_CHECKLIST.md` before launch.
- Wire Contact and COP32 pledge forms to Formspree, Resend, HubSpot, or a custom API endpoint.
- Optionally migrate `data/site-content.json` and `data/media-slots.json` to **Next.js App Router** or **Astro** for server-rendered SEO routes.
