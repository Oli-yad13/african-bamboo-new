import type { IllustrationKey } from "@/content/illustrations";
import type { photos } from "@/content/site";

/**
 * The words of the home page path (chapter 3): one plot followed from seed to
 * structure, each step beside its artist drawing. Every figure is from the
 * client's content (site-content.json).
 */

export const storyIntro = {
  title: "Follow one plot, from seed to structure",
  lede:
    "Across the Afromontane Arc, smallholder farmers, local enterprises and African Bamboo are restoring land, rebuilding soil and turning highland bamboo into material for low-carbon building.",
};

export type StoryChapter = {
  title: string;
  body: string;
  /** The sketch for this step (src/content/illustrations.ts), or a photo
   * where the sketch would repeat; the closing step has neither. */
  art?: IllustrationKey;
  photo?: keyof typeof photos;
  facts: { value: string; label: string }[];
};

export const storyChapters: StoryChapter[] = [
  {
    title: "It begins with half a hectare",
    art: "plot",
    body:
      "Highland plots average half a hectare, farmed season after season with little tree cover, until the soil can no longer hold its water. We start where the farmer stands, with a planting design made for this plot, its soil and its water.",
    facts: [{ value: "0.5 ha", label: "average smallholder plot" }],
  },
  {
    title: "The same hectare, many harvests",
    photo: "farmers",
    body:
      "Native highland bamboo and indigenous trees are planted among the crops and livestock already there. Roots hold the soil, the canopy holds the rain, and one hectare yields food, timber and certified forest carbon.",
    facts: [{ value: "VM0047", label: "Verra standard for the carbon project" }],
  },
  {
    title: "Nothing is wasted",
    art: "kiln",
    body:
      "Selective harvesting keeps the grove healthy. The residue that was once burned becomes biochar in closed-loop kilns run by local enterprises, and returns to the same farms as an affordable fertiliser for acidic soils.",
    facts: [
      { value: "25%", label: "of a grove, at most, harvested at a time" },
      { value: "3–5 yrs", label: "to measurable soil carbon uplift" },
    ],
  },
  {
    title: "Fibre becomes structure",
    art: "press",
    body:
      "Thermally modified and pressed, highland bamboo becomes an engineered fibre composite that outperforms tropical hardwood on strength and passes European certification, with process residues fuelling the line.",
    facts: [
      { value: "2×", label: "the throughput of standard pressing" },
      { value: "50%", label: "less energy" },
      { value: "⅓", label: "less resin" },
    ],
  },
  {
    title: "Held by many hands",
    art: "cooperative",
    body:
      "Seventy cooperatives across Oromia and Sidama bring together about 8,000 smallholder farmers, half of them women. Women- and youth-led enterprises work at every step of the chain.",
    facts: [
      { value: "70", label: "cooperatives" },
      { value: "400", label: "local enterprises" },
      { value: "4,500+", label: "jobs, half held by women" },
    ],
  },
  {
    title: "Restored landscapes, lasting income",
    body:
      "Each step is its own bankable pathway: forest and soil carbon, biochar and low-carbon technology. Together they make the restoration pay for itself.",
    facts: [],
  },
];
