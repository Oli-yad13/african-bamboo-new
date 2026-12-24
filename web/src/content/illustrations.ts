/**
 * The artist-drawn ink illustrations: fine navy pen line on a transparent
 * ground, all 3:2 at 1600 x 1067, in public/illustrations/. One set, drawn
 * once, used across the site. Handwritten notes are laid over them as text
 * (see `notes`), never baked into the image.
 */

export type Illustration = { src: string; alt: string; w: number; h: number };

const ill = (name: string, alt: string): Illustration => ({
  src: `/illustrations/${name}.webp`,
  alt,
  w: 1600,
  h: 1067,
});

export const illustrations = {
  ridge: ill("ridge", "A highland ridge with a stand of bamboo on its crest and terraced fields below"),
  plot: ill("plot", "A farmer marking out a half-hectare plot of tired soil, with seedlings ready to plant"),
  grove: ill("grove", "Bamboo and indigenous trees growing among maize and crops, roots holding the soil"),
  kiln: ill("kiln", "A farmer carrying harvested culms past a closed-loop biochar kiln and sacks of biochar"),
  press: ill("press", "A bamboo board press with stacked engineered boards and a small timber-framed house"),
  cooperative: ill("cooperative", "A cooperative of farmers, women and men, standing together beside young bamboo"),
  pavilion: ill("pavilion", "An open pavilion built from engineered bamboo, with people gathering under its roof"),
  exchange: ill("exchange", "People from two continents around a table, sharing samples of bamboo and soil"),
};

export type IllustrationKey = keyof typeof illustrations;

/** Handwritten notes for each drawing, in % of its box. Words from the site copy only. */
export const notes: Partial<Record<IllustrationKey, { text: string; x: number; y: number; tone?: "red" | "orange" | "blue" }[]>> = {
  ridge: [{ text: "highland bamboo", x: 74, y: 16, tone: "blue" }],
  plot: [
    { text: "planting design", x: 72, y: 26, tone: "blue" },
    { text: "tired soil", x: 50, y: 95, tone: "red" },
  ],
  grove: [
    { text: "timber", x: 52, y: 6 },
    { text: "forest carbon", x: 82, y: 18, tone: "blue" },
    { text: "food", x: 84, y: 50 },
    { text: "roots hold the rain", x: 30, y: 96, tone: "blue" },
  ],
  kiln: [
    { text: "25% at most", x: 14, y: 12, tone: "red" },
    { text: "closed-loop kiln", x: 66, y: 22, tone: "blue" },
    { text: "biochar back to the soil", x: 84, y: 52, tone: "orange" },
  ],
  press: [
    { text: "⅓ less resin", x: 31, y: 13, tone: "blue" },
    { text: "outperforms hardwood", x: 85, y: 64, tone: "red" },
  ],
};
