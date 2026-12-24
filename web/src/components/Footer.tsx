import { getImageProps } from "next/image";
import Link from "next/link";
import { site, solutionShort, solutionSlug } from "@/content/site";

const columns = [
  {
    title: "About",
    links: [
      { href: "/about-us", label: "About us" },
      { href: "/our-approach", label: "Our approach" },
      { href: "/our-projects", label: "Our projects" },
    ],
  },
  {
    title: "Our solutions",
    links: [1, 2, 3].map((id) => ({ href: solutionSlug(id), label: solutionShort[id] })),
  },
  {
    title: "Insights",
    links: [
      { href: "/insights", label: "Insights and press" },
      { href: "/cop-32", label: "COP 32 pavilion" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/contact-us", label: "Contact us" },
      { href: "/contact-us?role=Carbon%20buyer", label: "Buy carbon credits" },
      { href: "/contact-us?role=Financier", label: "Invest with us" },
    ],
  },
];

/*
 * The grove banner: a stand drawn in three depths (far and mid culms behind
 * the name, near culms in front of it) with the name set in an SVG on the
 * same viewBox as the drawings. Each word is fitted with textLength, so it
 * spans the same share of the width whatever the font metrics, and the near
 * culms always land where they were composed: in the gap between the words
 * and at the left edge of the frame. The geometry below is shared with
 * scripts/footer-grove.mjs, which draws the layers.
 *
 * From 640px the name runs on one line (2400×900); on phones it stacks on
 * two lines (1200×1320) so it stays large. <picture> loads only one set.
 */
/** Matches VERSION in scripts/footer-grove.mjs (the file names change with each redraw). */
const grove = 4;

const wide = {
  w: 2400,
  h: 900,
  size: 290,
  words: [
    { s: "African", x: 96, y: 790, len: 957 },
    { s: "Bamboo", x: 1209, y: 790, len: 1095 },
  ],
};
const tall = {
  w: 1200,
  h: 1320,
  size: 286,
  words: [
    { s: "African", x: 60, y: 955, len: 944 },
    { s: "Bamboo", x: 60, y: 1215, len: 1080 },
  ],
};

function Layer({ name }: { name: "back" | "front" }) {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: wideSet },
  } = getImageProps({ ...common, src: `/sketches/footer-stand-${grove}-${name}.webp`, width: wide.w, height: wide.h });
  const {
    props: { srcSet: tallSet, ...rest },
  } = getImageProps({ ...common, src: `/sketches/footer-stand-${grove}-${name}-m.webp`, width: tall.w, height: tall.h });
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={wideSet} sizes="100vw" />
      <source srcSet={tallSet} sizes="100vw" />
      {/* src, width and height come from getImageProps (the phone set); art direction per Next docs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...rest} alt="" className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

function Wordmark({ set, className }: { set: typeof wide; className: string }) {
  return (
    <svg viewBox={`0 0 ${set.w} ${set.h}`} className={`serif absolute inset-0 size-full fill-paper ${className}`} data-footer-wordmark>
      {set.words.map((w) => (
        <text key={w.s} x={w.x} y={w.y} fontSize={set.size} textLength={w.len} lengthAdjust="spacing">
          {w.s}
        </text>
      ))}
    </svg>
  );
}

/** A grove drawn in pale ink with the name standing in it, then the site map. */
export function Footer() {
  return (
    <footer className="on-night bg-night text-paper">
      <div className="relative aspect-[1200/1320] overflow-hidden sm:aspect-[2400/900]" aria-hidden="true">
        <Layer name="back" />
        <Wordmark set={tall} className="sm:hidden" />
        <Wordmark set={wide} className="hidden sm:block" />
        <Layer name="front" />
      </div>

      <div className="wrap pt-[clamp(2.75rem,5vw,4.5rem)] pb-8">
        <div className="flex flex-col gap-8 border-b border-night-line pb-[clamp(2.5rem,5vw,4rem)] lg:flex-row lg:items-end lg:justify-between">
          <p className="serif t-statement max-w-[24ch]">
            Building nature-based economies that create higher-value markets in the Eastern Afromontane Arc.
          </p>
          <Link href="/contact-us" className="pill shrink-0 self-start lg:self-auto">
            Contact us
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-[clamp(2.5rem,5vw,3.5rem)] sm:gap-x-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ab-logo-cropped-white.svg" alt={site.name} width={418} height={132} className="h-9 w-auto" />
            <p className="t-small mt-5 max-w-[30ch] text-night-mute">{site.places}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="t-small text-night-mute">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-10 items-center text-[0.95rem] text-paper/90 decoration-1 underline-offset-[0.3em] transition-colors hover:text-paper hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="t-small mt-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-3 border-t border-night-line pt-6 text-night-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} African Bamboo BV</p>
          <p>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="link text-paper">
                {site.email}
              </a>
            ) : (
              <span className="pending">contact email to confirm</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
