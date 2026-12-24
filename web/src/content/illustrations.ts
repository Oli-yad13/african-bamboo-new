/**
 * The hand-drawn sketches: wobbly pen line with soft colour and the labels
 * written in by hand, lifted off their paper onto a transparent ground, all
 * trimmed to the drawing, in public/illustrations/. One set, used across the site.
 * ridge, plot and grove are the same agroforestry sketch: use one per page.
 */

export type Illustration = { src: string; alt: string; w: number; h: number };

const ill = (name: string, w: number, h: number, alt: string): Illustration => ({
  src: `/illustrations/${name}-sketch.webp`,
  alt,
  w,
  h,
});

const agroforestry = ill(
  "agroforestry",
  824,
  593,
  "A half-hectare plot of eroded soil restored with bamboo and trees, roots holding water, food and carbon growing on it",
);

export const illustrations = {
  ridge: agroforestry,
  plot: agroforestry,
  grove: agroforestry,
  kiln: ill("biochar", 1004, 574, "A farmer feeding bamboo residue into a biochar kiln, the biochar going back to the soil as soil carbon"),
  press: ill("scrimber-press", 939, 424, "Raw bamboo culms going through a press and coming out as a structural beam, at half the energy and twice the output"),
  cooperative: ill("cooperative-aggregation", 1093, 644, "Farmers carrying bamboo from their plots to a cooperative, where it is weighed, mapped and linked to market"),
  pavilion: ill("pavilion", 955, 501, "A woven bamboo pavilion in Addis Ababa for COP32, built from highland bamboo"),
  exchange: ill("exchange", 784, 555, "Two people on either side of a valley passing research and field craft to each other along a line"),
};

export type IllustrationKey = keyof typeof illustrations;

/** Handwritten notes over a drawing, in % of its box. The sketches carry their
 * own hand-written labels, so none are laid over them. */
export const notes: Partial<Record<IllustrationKey, { text: string; x: number; y: number; tone?: "red" | "orange" | "blue" }[]>> = {};
