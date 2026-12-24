# African Bamboo — Website Prototype & Developer Handoff

Editorial, documentary-led web platform for **African Bamboo**, built from the Dec 17, 2026 developer content brief with **Thryve Earth** (overall flow, COP32 announcement bar, audience pathways) and **Varaha Earth** (Our Projects overview, impact strip, clickable project dossiers) as design references.

## How to Get the Full `.zip` Folder
1. Open **`african_bamboo.html`** in the **Preview** pane (or open the downloaded file locally in any browser).
2. Scroll to the **footer → Connect** column.
3. Click **`Download project ZIP (.zip)`**.

Your browser will generate and download **`african-bamboo-website.zip`** with **16 files**:

```text
african-bamboo-website/
├── index.html                           # Complete self-contained site (all 10 views)
├── README.md                            # This documentation
├── CONTINUE_PROMPT.md                   # Copy-paste prompt for next dev/AI session
├── CONTENT_CHECKLIST.md                 # Pre-launch data, bio, link & legal checklist
├── data/
│   ├── site-content.json                # All structured copy, team, partners, news & projects
│   └── media-slots.json                 # All 36 photography slot keys & current URLs
├── assets/
│   └── images/
│       └── PLACEHOLDERS.md              # Recommended filenames, aspect ratios & subjects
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

> **Note:** If an embedded preview sandbox blocks automatic downloads, save `african_bamboo.html` to your computer, double-click it in Chrome/Safari/Edge, and click **Download project ZIP (.zip)** in the footer.

## Running Locally
- Open `index.html` directly in your browser, **or** run a local static server:
  ```bash
  python3 -m http.server 8000
  ```
  and visit `http://localhost:8000`.
- Click **Media slots (swap photos)** in the footer to test real field photos live by pasting URLs or choosing local image files.

## Site Map (10 Routed Views)
| Route | Highlights |
| :--- | :--- |
| `#home` | Dismissible COP32 ribbon, 3-photo crossfading hero, Our Approach sticky switcher, tilted pebble-card Solutions carousel, Project spotlight carousel, 3-pathway Partner With Us gateway, filterable 31-partner grid |
| `#approach` | Full Problem → Solution split layout for all 3 pathways + Integrated Portfolio summary matrix |
| `#solutions/1` | Permanence Through Community-Led Agroforestry + 5-step Delivery Mechanisms carousel |
| `#solutions/2` | Bio-waste to Healthy Soils + 7-step Delivery Mechanisms carousel |
| `#solutions/3` | Bio-composite Manufacturing Platform + 6 engineering benchmarks + 6-step Delivery Mechanisms carousel |
| `#projects` | Impact at Scale strip, 3 clickable image-based project cards with slide-over dossiers, Registries & Funding strip |
| `#about` | 4.2M ha mission thesis, 4-country strip, 6-paragraph Story, North to South Knowledge Exchange, searchable 27-person Team directory, Support Team tribute, 4 Advisors |
| `#insights` | Story Pillar feature, filterable Knowledge Hub articles with briefing drawer, searchable 17-item Press archive |
| `#cop32` | Dark-mode Bamboo Cloud Pavilion page with live Addis Ababa countdown (8 Nov 2027), sponsorship pillars & pledge form |
| `#contact` | Dynamic role-routing inquiry form (`Carbon buyer`, `Development partner`, `Financier`, `Other / Collaborator`) |

## Design System & Tokens
- **Surfaces:** Paper `#F5F4EF` · Linen `#EBE9E1` · Ivory `#FAF8F1` · Obsidian `#0E110E`
- **Accents & Ink:** Ink `#141512` · Umber `#55544E` · Deep Moss `#233D2E` · Brand Navy `#071A36` · Clay `#7D6044`
- **Typography:** `Inter` (UI/body), `Instrument Serif` italic (editorial emphasis), `IBM Plex Mono` (labels/metrics), `Nunito` (official African Bamboo wordmark)
- **Logo Lockups:** Full horizontal `African / Bamboo` SVG on tablet/desktop (`>= 640px`) and compact `AB` monogram on mobile, automatically shifting between navy `#071A36` and inverted ivory/navy cutouts over dark heroes.

## Pre-Launch Content Checklist (Summary)
Before deploying publicly, resolve these placeholders (full checklist inside `CONTENT_CHECKLIST.md` in the ZIP):
- Replace `x` figures across Projects 01–03 and the Impact at Scale strip (reconciled with ~8,000 farmers, 70 cooperatives, 400+ MSMEs, 4,500+ jobs).
- Populate **Funders** fields on all 3 projects and confirm Project 03 location (`HAWASSA, ETHIOPIA`).
- Confirm all 13 inferred (`*`) team bios (especially **Ziyad Alemayehu** pronouns and spelling out **PDIC** for Tsega Abera), add `[x]` combined years of experience, Dutch team profiles, and past intern spotlights.
- Confirm logo files & usage permissions for all **31** partners (30 Home + **SECA**).
- Add dates, copy, and deep links for the 5 articles and 17 press items (and decide keep/drop on *The Guardian*).
- Confirm COP32 pledge tier amounts (`[AMOUNT]`), Contact `[RESPONSE TIME]`, `[CONTACT EMAIL]`, and LinkedIn URL.
- Connect Contact and COP32 forms to a real backend/form endpoint (Formspree, Resend, or HubSpot).

## Recommended Production Upgrade
1. Migrate `data/site-content.json` and `data/media-slots.json` into **Next.js (App Router)** or **Astro** for clean, SEO-indexed URLs (`/our-approach`, `/our-projects`, `/solutions/community-led-agroforestry`, `/cop-32`, etc.).
2. Replace Unsplash placeholder URLs in `data/media-slots.json` with approved high-res African Bamboo photos in `assets/images/`.
3. Deploy to **Vercel**, **Netlify**, or **Cloudflare Pages**.