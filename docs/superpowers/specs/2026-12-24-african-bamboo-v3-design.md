# African Bamboo website v3: design

Date: 2026-12-24 · Branch `v3` · App in `web/`

## Intent

African Bamboo's own team designed a mockup ("AB website mockup v2,
Sitemap 7 Dec": nine pages). Its copy is the **final content**. The job is
not to replicate the mockup but to lift it to design-studio level, the bar
set by DtMF Studio (`D:\prog\dtmf studio`): one signature moment that
could only belong to this company, disciplined type and spacing, motion
that explains, and pages that hold the reader.

Audience, from the mockup's contact form: carbon buyers, development
partners and financiers. They should come away certain that this is a
serious, investable operator with real land, real people and real
technology, in the Ethiopian highlands.

## Sources

- Copy, verbatim: `C:\Users\Lu\AppData\Local\Temp\claude\s\868621065001\scratchpad\ab-team\ab-team-copy.md`
  (rendered HTML of each page beside it, `00-home.html` … `08-contact-us.html`).
  Content files in `web/src/content/` are the in-repo source of truth once written.
- Images: the mockup's photos, people, partner logos and pavilion renders,
  plus the client's Drive photos already in the repo. All are prepared into
  `web/public/media/` (see Media).
- Illustrations: the six hand sketches (`public/sketches/0*.webp`) and the
  contour/canopy atmosphere sheets. They appear **in the background or small**,
  never as a section's main image.

## Goals

- Every page of the mockup, with its copy: Home, Our approach, Solutions
  01–03, Knowledge hub (`/insights`), About us (mission, vision, evolution,
  team, advisors), COP32, Contact us.
- One signature hero moment (below), then a small set of motion pieces used
  consistently.
- From a 360 px phone to a wide desktop; touch and mouse; keyboard.
- Ships to the existing Vercel project (`deploy` remote, `main`).

## Non-goals

- A CMS. Content is typed files.
- Sending forms anywhere: forms open the visitor's mail app (as DtMF) or
  show a local confirmation; nothing is stored.
- An `/our-projects` page: the mockup has none. Projects live on Home and
  Our approach. "All our projects" goes to `/our-approach#projects`.

## Anti-goals (fails even if it works)

- Looks like a template or generic AI output (charles-unslop's tells:
  eyebrow labels in caps everywhere, three identical cards, gradient text,
  icon-on-every-label, dotted dividers).
- Invents figures, quotes, partners, dates or claims. Placeholders in the
  mockup (`[X]`, `[AMOUNT]`, `[DATE]`, `[Photo to come]`, `[CONTACT EMAIL]`,
  `[full addresses to add]`, `[RESPONSE TIME]`, `[Role and years to add]`)
  render as a quiet `to confirm` chip, never as invented values.
  Review-only notes in the mockup (e.g. "Option A (fuller) / Option B
  (shorter)", "[Logo files to add…]") are not shown.
- Green or teal panels (rejected by the owner earlier). The donkey photo
  (`bamboo-transport`) is not used. No blob characters. No AI-generated
  illustrations.
- Stutters on a mid-range phone; blank or broken without WebGL or with
  reduced motion.

## Direction

- **Character:** grounded, exact, generous.
- **World:** the Eastern Afromontane Arc: cloud forest over layered ridges,
  highland bamboo, the scrimber board. Navy night and cloud light.
- **Concept:** *the mist lifts.* Every page opens in the highlands' cloud
  and clears to the work underneath: land, people, material.
- **Signature (home hero):** the golden-hour highland photograph under a
  live WebGL mist: drifting fbm cloud that parts around the pointer and
  thins as you scroll, until the land is clear and the headline has
  settled. Reduced motion or no WebGL: the photograph with a still CSS mist.
- **Signature detail:** the sky-blue culm node: a short horizontal rule with
  a small ring (the node of a bamboo culm) used as the one marker for
  sequence (approach steps, delivery mechanisms, timeline), and nowhere else.

## Tokens

Colour (brand navy and sky from the logo and the team's mockup):

| Token | Hex | Use |
|---|---|---|
| `night` | `#0a1a3e` | brand navy: dark chapters, footer, text on light |
| `night-deep` | `#06112b` | deepest ground under photos |
| `night-line` | `#22345c` | rules on navy |
| `night-mute` | `#a9b5cd` | secondary text on navy |
| `paper` | `#ffffff` | light ground |
| `mist` | `#eef3f8` | soft light ground (alternating chapters) |
| `rule` | `#dde3ec` | rules on light |
| `mute` | `#56617a` | secondary text on light (≥4.5:1 on paper and mist) |
| `sky` | `#6bbceb` | the one accent: on navy, buttons, the culm node |
| `sky-deep` | `#1f62b8` | accent text/links on light |

No other hues in the chrome. Photographs carry the colour.

Type:
- Display: **Jost** 300/400 (geometric, Futura lineage, kin to the brand's
  Century Gothic). Large, tight (-0.03 to -0.045em), sentence case.
- Text: **Figtree** 400/500.
- Data (registry fields, figures' units only): IBM Plex Mono 400, small.
- Scale (fluid clamp): hero 3.2→7rem; page title 2.8→5.5rem; h2 2.1→3.6rem;
  h3 1.25→1.6rem; lede 1.15→1.4rem; body 1.0625rem/1.6; small 0.875rem.
- Like DtMF: on screens ≥1600 px, `html { font-size: min(1vw, 30px) }` so the
  layout scales instead of floating in a column.

Shape and space:
- 4 px grid. Section padding `clamp(5rem, 10vw, 10rem)`.
- Photos: radius `clamp(1rem, 1.6vw, 1.75rem)`. Buttons: full pill.
  Cards: radius `1.25rem`, one depth cue (a hairline OR a shadow, not both).
- Container: `max-width 92rem`, gutters `clamp(1.25rem, 4vw, 4rem)`.

## Motion kit (`src/components/fx/`)

Few pieces, used everywhere the same way. All respect
`prefers-reduced-motion` (show the end state) and work without script.
- `Mist` (hero WebGL, home only; pages use a still CSS mist on their intro).
- `Reveal`: lines of a heading rise from a mask once, on enter.
- `ImageReveal`: a photo uncovers from its frame (clip-path) once, with a
  slight scale settle.
- `Count`: a confirmed figure counts up once on enter (tabular nums).
  Placeholders never count.
- `Marquee`: the partner logos, slow, pauses on hover/focus, static for
  reduced motion.
- Lenis smooth scroll (exists), GSAP ScrollTrigger (exists in `src/lib/gsap.ts`).

## Pages (content from the mockup; layout is ours)

1. **Home:** hero (Mist, headline, "See our approach" / "Contact us") →
   three-image band → Our approach (three steps with the culm node, each
   with its photo) → Our solutions (three, distinct layouts, not three equal
   cards) → Explore our projects (project 01 featured with its figures
   20,000 ha / 20,000 farmers / 350,000 tCO₂e/year / 315 MSMEs and
   cooperatives, species, standard, partner chips; 02 and 03 as a gallery
   strip) → We've worked with (logo marquee) → CTA band → footer.
2. **Our approach:** intro + statement, then the three problem → solution
   pairs as chapters (photo + faint hand sketch in the background), the
   integration statement, projects with "Impact at scale" (`to confirm`
   chips), partners and programs, CTA.
3. **Solutions 01–03** (`/solutions/1..3`; 01 agroforestry, 02 biochar,
   03 bio-composite): hero with photo, "Our delivery mechanisms" as the
   culm-node sequence, "Where this solution is at work" project record
   (location, fields, figures as `to confirm`, partner chips/logos),
   "Explore our other solutions", CTA.
4. **Knowledge hub** (`/insights`): intro, the story pillar "We can't
   outperform our ecosystem" with its four strands, the seven items
   (`[DATE]` → to confirm), "In the news" list (real outlets, titles, dates
   as given; missing dates → to confirm; links only where the mockup has
   them, otherwise not clickable), CTA.
5. **About us:** mission (4.2 million hectares statement over the clouds
   photo) → vision (founders photo + quote) → evolution (the narrative; use
   the fuller text, no option switch) → "The team that shaped African
   Bamboo" (journey carousel with the seven photos) → Leadership (three,
   Mohamedamin's photo to confirm) → Key experts in four groups (cards that
   open for the bio; "[Photo to come]" → monogram) → wider team line →
   Board of advisors → CTA.
6. **COP32:** "COP32 · Addis Ababa · November 2027"; hero with the pavilion
   render; the pavilion section with 8 to 19 Nov / Addis Ababa / 100% native
   highland bamboo and the two model views; why sponsor (three); make a
   pledge (levels with `to confirm` amounts, form).
7. **Contact us:** headline, the three steps, "I am a..." (Carbon buyer /
   Development partner / Financier) with the conditional field, form,
   the farmer-in-the-cap photo.

Shared: Header with About us ▾ (Our Mission, Our Vision, Our Evolution,
Our Team → anchors) and Our solutions ▾ (three); Insights; COP 32; Contact
us pill. Footer with the brand line, places (addresses to confirm), the
four link groups, LinkedIn.

## Media

`web/scripts/prepare-v3-media.mjs` converts the downloaded mockup images
(`…/scratchpad/ab-team/blobs/<hash>`) into `web/public/media/`:
`photos/`, `people/`, `pavilion/`, `partners/` (logos, transparent webp,
height 160). Manifest of names in `web/src/content/media.ts`.

## Left to the builder

Exact layouts per section, within the tokens and motion kit; which photo
goes where where the mockup has none; the background placement of the
sketches (low opacity, behind text-free areas).
