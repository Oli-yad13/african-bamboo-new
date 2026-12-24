import { sketches, solutionSlug, type Sketch } from "@/content/site";

/* The value chain, one stage per drawing, in the order the bamboo travels. */
export type Stage = {
  key: string;
  word: string;
  title: string;
  summary: string;
  rows: [string, string][];
  sketch: Sketch;
  href: string;
  linkLabel: string;
};

export const chain: Stage[] = [
  {
    key: "plot",
    word: "Plot",
    title: "Stitching the 0.5 ha highland plot back together",
    summary:
      "Smallholder farmers, youth and women bring native highland bamboo and indigenous trees back into their crop and livestock systems, so the same hectare produces food, timber and certified forest carbon credits.",
    rows: [
      ["Starts as", "Fragmented plots of about 0.5 ha, farmed without fallow"],
      ["Work", "Site-specific planting models, seedlings and inputs"],
      ["Becomes", "Food, timber and certified forest carbon credits"],
      ["Standard", "Verra VM0047 (ARR)"],
    ],
    sketch: sketches.plot,
    href: solutionSlug(1),
    linkLabel: "Community-led agroforestry",
  },
  {
    key: "cooperative",
    word: "Cooperative",
    title: "Organizing farmers into groups that can be financed",
    summary:
      "Fragmented smallholders are organized into accountable, community-led producer groups. Every plot is mapped and digitized, and secured buyers with a verifiable track record make the groups bankable.",
    rows: [
      ["Starts as", "Fragmented small-scale producers"],
      ["Work", "Aggregation, governance and DMRV mapping of every plot"],
      ["Becomes", "70 cooperatives across Oromia and Sidama"],
      ["Reach", "About 8,000 smallholder farmers, 50% of them women"],
    ],
    sketch: sketches.cooperative,
    href: solutionSlug(1),
    linkLabel: "How the producer groups work",
  },
  {
    key: "kiln",
    word: "Kiln",
    title: "Turning residue into biochar for the same soils",
    summary:
      "Local enterprises selectively harvest up to 25% of poorly managed smallholder bamboo. The green waste goes through closed-loop retort pyrolysis and returns to the farms as an affordable biofertilizer for acidic highland soils.",
    rows: [
      ["Starts as", "Bamboo green waste and forest residue"],
      ["Work", "Closed-loop retort pyrolysis, run by trained local operators"],
      ["Becomes", "Biochar biofertilizer and soil organic carbon uplift in 3 to 5 years"],
      ["Registry", "Isometric"],
    ],
    sketch: sketches.kiln,
    href: solutionSlug(2),
    linkLabel: "Bio-waste to healthy soils",
  },
  {
    key: "press",
    word: "Press",
    title: "Pressing culms into structural composite boards",
    summary:
      "Dry thermal modification and high-pressure pressing turn native highland bamboo into high-performance natural fiber composites for construction. This commercial demand is what lets the restoration pay for itself.",
    rows: [
      ["Starts as", "Highland bamboo culms"],
      ["Work", "Twice the industrial pressing throughput, 50% less energy, a third less resin"],
      ["Becomes", "Scrimber boards and licensed manufacturing IP"],
      ["Standard", "European certification standards"],
    ],
    sketch: sketches.press,
    href: solutionSlug(3),
    linkLabel: "Bio-composite manufacturing",
  },
];
