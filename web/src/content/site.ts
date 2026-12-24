import raw from "@/data/site-content.json";

/* Copy comes from "AB Website Content for Developers" (17 Dec 2026) via
   src/data/site-content.json. Figures the client has not supplied yet are
   written as "x ..." in that file and shown on the page as pending. */

export type Mechanism = { title: string; text: string };
export type Benchmark = { label: string; value: string; note?: string };
export type Solution = {
  id: number;
  title: string;
  shortIntro: string;
  fullIntro: string;
  benchmarks?: Benchmark[];
  mechanisms: Mechanism[];
};
export type Approach = {
  title: string;
  problemTitle: string;
  problemText: string;
  solutionLabel: string;
  solutionParagraphs: string[];
};
export type Project = {
  id: number;
  location: string;
  title: string;
  description: string;
  chips: string[];
  figures: string[];
  registry: string;
  strategicPartners: string;
  commercialPartners: string;
  funders: string;
  solutionId: number;
};
export type Partner = { name: string; cat: string };
export type Person = { name: string; role: string; dept: string; bio: string };
export type Advisor = { name: string; tag: string; bio: string };
export type Article = { date: string; type: string; title: string; summary: string; solutionId: number };
export type News = { outlet: string; title: string; date: string; url: string };

type Raw = {
  approach: Approach[];
  solutions: Solution[];
  projects: Project[];
  partners: Partner[];
  team: Person[];
  supportTeam: string[];
  advisors: Advisor[];
  articles: Article[];
  news: News[];
};

const c = raw as unknown as Raw;

export const site = {
  name: "African Bamboo",
  // Set NEXT_PUBLIC_SITE_URL to the live domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "African Bamboo builds agroforestry-to-market value chains across the Eastern Afromontane Arc: community-led agroforestry, biochar biofertilizer from forest residue, and low-carbon bamboo composites.",
  mission:
    "We help smallholder farmers and local enterprises across the Afromontane Arc turn restored landscapes into lasting income, through community-led agroforestry, healthier soils and low-carbon bamboo manufacturing.",
  approachIntro:
    "We build agroforestry-to-market value chains that integrate regenerative agroforestry, forest and soil carbon, biofertilizer and manufacturing technology into independently bankable pathways that together form a diversified, de-risked portfolio.",
  portfolio:
    "Our value chain integrates forest and soil carbon, biochar and low-carbon technology into independently bankable pathways for smallholder producers and anchor enterprises, together forming a diversified, de-risked investment portfolio.",
  projectsIntro:
    "Our projects put our three solutions to work across the Afromontane Arc, bringing smallholder farmers, local enterprises and partners together around clear, tracked targets, from planting to market.",
  places: "Addis Ababa, Ethiopia and Delft, the Netherlands",
  // Not supplied yet. Shown as a visible placeholder until the client confirms.
  email: null as string | null,
  linkedin: null as string | null,
};

export const approach = c.approach;
export const solutions = c.solutions;
export const projects = c.projects;
export const partners = c.partners;
export const team = c.team;
export const supportTeam = c.supportTeam;
export const advisors = c.advisors;
export const articles = c.articles;
export const news = c.news;

export const solutionSlug = (id: number) => `/solutions/${id}`;
export const getSolution = (id: number) => solutions.find((s) => s.id === id);

/** Short names used in navigation and links. */
export const solutionShort: Record<number, string> = {
  1: "Community-led agroforestry",
  2: "Bio-waste to healthy soils",
  3: "Bio-composite manufacturing",
};

/** Figures the client has confirmed (brief, About us, Our story). */
export const impact = {
  cooperatives: "70",
  farmers: "8,000",
  msmes: "400",
  jobs: "4,500",
};

export const nav = [
  { href: "/our-approach", label: "Our approach" },
  { href: "/solutions/1", label: "Solutions", match: "/solutions" },
  { href: "/our-projects", label: "Projects" },
  { href: "/about-us", label: "About us" },
  { href: "/insights", label: "Insights" },
  { href: "/cop-32", label: "COP 32" },
];

/* Photographs from the client's Drive folder "African Bamboo". */
export type Photo = { src: string; alt: string; w: number; h: number; pos?: string };
export const photos = {
  transport: {
    src: "/photos/bamboo-transport.webp",
    alt: "A woman leads a horse dragging long bamboo culms across a highland pasture, with farms and forest on the hills behind",
    w: 2400,
    h: 1578,
  },
  splitting: {
    src: "/photos/women-splitting-culms.webp",
    alt: "Five women crouch on wooden boards, splitting bamboo culms into strips by hand",
    w: 1920,
    h: 1210,
  },
  harvest: {
    src: "/photos/highland-bamboo.webp",
    alt: "A young woman in a white shawl harvests highland bamboo with a blade",
    w: 2000,
    h: 1409,
  },
  sidama: {
    src: "/photos/agroforestry-sidama.webp",
    alt: "Visitors and farmers sit among young bamboo during a stakeholder visit in Sidama",
    w: 2000,
    h: 1333,
  },
  biochar: {
    src: "/photos/biochar.webp",
    alt: "Close view of biochar made from bamboo residue",
    w: 2000,
    h: 2667,
  },
  factory: {
    src: "/photos/composite-factory.webp",
    alt: "The African Bamboo factory, a long grey building with a red loading door and the company sign in front",
    w: 2000,
    h: 1500,
  },
  boards: {
    src: "/photos/boards-table.webp",
    alt: "Two bamboo composite boards laid side by side on a desk, showing the grain of pressed fibre",
    w: 2400,
    h: 1800,
  },
  board: {
    src: "/photos/board-window.webp",
    alt: "A bamboo composite board leaning against a workshop window",
    w: 2400,
    h: 3200,
  },
  farmers: {
    src: "/photos/sidama-farmers.webp",
    alt: "Women and men from Sidama farming cooperatives listen during a community session",
    w: 2400,
    h: 1600,
  },
  meeting: {
    src: "/photos/stakeholder-meeting.webp",
    alt: "A woman listens during a community meeting while others take photos behind her",
    w: 480,
    h: 720,
  },
} satisfies Record<string, Photo>;

/* The value-chain drawings. The notes are drawn into each one. */
export type Sketch = { src: string; alt: string };
export const sketches = {
  plot: {
    src: "/sketches/01-agroforestry-loop.webp",
    alt: "Drawing: a farmer in a shawl sews an eroded 0.5 ha plot to a restored one, where bamboo and an indigenous tree grow and roots hold water",
  },
  cooperative: {
    src: "/sketches/06-cooperative-aggregation.webp",
    alt: "Drawing: three farmers carry bamboo bundles from their plots to a cooperative platform, where it is weighed and a plot is marked on a map",
  },
  kiln: {
    src: "/sketches/02-biochar-cycle.webp",
    alt: "Drawing: a worker feeds bamboo residue into a biochar kiln; the biochar falls out and goes back into healthy soil",
  },
  press: {
    src: "/sketches/03-scrimber-press.webp",
    alt: "Drawing: an operator turns the crank of a press that turns a bundle of raw bamboo into a structural beam",
  },
  exchange: {
    src: "/sketches/04-afromontane-exchange.webp",
    alt: "Drawing: a researcher and a farmer on two hillsides pass research notes and a bamboo culm to each other along a rope",
  },
  pavilion: {
    src: "/sketches/05-bamboo-pavilion.webp",
    alt: "Drawing: a builder on a ladder fits a curved slat into a wave-shaped bamboo pavilion in Addis Ababa",
  },
} satisfies Record<string, Sketch>;

export const SKETCH_W = 1344;
export const SKETCH_H = 756;

export const solutionArt: Record<number, { sketch: Sketch; photo: Photo }> = {
  1: { sketch: sketches.plot, photo: photos.sidama },
  2: { sketch: sketches.kiln, photo: photos.biochar },
  3: { sketch: sketches.press, photo: photos.boards },
};

export const projectPhoto: Record<number, Photo> = {
  1: photos.farmers,
  2: photos.biochar,
  3: photos.factory,
};

/** "x hectares" → pending, anything else → a confirmed figure. */
export const isPending = (figure: string) => /^x\b/i.test(figure.trim());

/* The artist's ink drawings for each solution and project (inner pages). */
export const solutionInk: Record<number, import("@/content/illustrations").IllustrationKey> = {
  1: "grove",
  2: "kiln",
  3: "press",
};
