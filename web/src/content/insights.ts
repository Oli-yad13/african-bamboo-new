/**
 * Knowledge hub (/insights), verbatim from African Bamboo's mockup
 * ("05-knowledge-hub.html"). `null` is a placeholder the team left open
 * ([DATE], [SHORT SUMMARY], [Date to add], [Title] …) and renders as
 * "to confirm". The mockup links every item and press entry to "#", so
 * no item has a destination yet: `href` stays unset until the team gives one.
 */

export const hub = {
  kicker: "Knowledge hub",
  title: "What we are learning as we build nature-based economies.",
  intro: "Case studies, learnings, stories and news from our work with smallholder farmers, cooperatives and partners.",
};

export const pillar = {
  kicker: "Story pillar",
  title: "We can't outperform our ecosystem.",
  text: "Our growth is only as strong as the farmers, cooperatives, MSMEs, partners and landscapes around us. This series follows that ecosystem: who is in it, what it needs, and how we grow together.",
  action: "Read the series",
  /** "[First stories in the series to add]" */
  firstStories: null as string | null,
  strands: [
    "Smallholder farmers and cooperatives",
    "MSMEs and value chain actors",
    "Partners and buyers",
    "Landscapes and biodiversity",
  ],
};

export type HubItem = {
  /** null: "[DATE]". */
  date: string | null;
  type: "Case study" | "Learning" | "Impact story" | "Event";
  /** The bracketed tag the team put in front of some titles ("[WHITE PAPER] …"). */
  format?: "Case study" | "White paper" | "Learning";
  title: string;
  /** null: "[SHORT SUMMARY]". */
  summary: string | null;
  href?: string;
};

export const items: HubItem[] = [
  {
    date: null,
    type: "Case study",
    format: "Case study",
    title: "Access to finance for smallholder farmers and biochar enterprises",
    summary: null,
  },
  {
    date: null,
    type: "Case study",
    format: "Case study",
    title: "Green skills and jobs from the voluntary carbon market",
    summary: "In preparation.",
  },
  {
    date: null,
    type: "Learning",
    format: "White paper",
    title: "Supporting Ethiopia's carbon regulation",
    summary: "In preparation.",
  },
  {
    date: null,
    type: "Learning",
    format: "Learning",
    title: "The carbon and industry nexus",
    summary: "In preparation.",
  },
  {
    date: null,
    type: "Impact story",
    title: "Faces of Sidama | Restoring the Landscape",
    summary: "A weekly series of stories from smallholder farmers and entrepreneurs.",
  },
  {
    date: null,
    type: "Impact story",
    title: "Faces of Sidama | Turning Residues into Livelihoods",
    summary: "How biochar is creating new income in Sidama.",
  },
  {
    date: null,
    type: "Event",
    title: "Sidama stakeholder meeting",
    summary: "Highlights from our annual stakeholder meeting with SECA in Aleta Wondo, 21 November 2026.",
  },
];

/** The item given the large place on the page (the event, with its real summary). */
export const featuredTitle = "Sidama stakeholder meeting";

export type PressItem = {
  outlet: string;
  /** null: "[Title]". */
  title: string | null;
  /** null: "[Date to add]". */
  date: string | null;
  /** Only where the team gives a real URL (none yet: the mockup links to "#"). */
  href?: string;
};

export const press = {
  kicker: "In the news",
  title: "Where African Bamboo has been featured.",
  items: [
    { outlet: "The Africa Report", title: "African Bamboo bets on carbon credits to scale up Ethiopia operations", date: null },
    { outlet: "Addis Insight", title: "Transformative Afforestation Project in Ethiopia Listed on Verra", date: "5 September 2024" },
    { outlet: "P4G", title: "African Bamboo case study", date: "2024" },
    { outlet: "P4G", title: "African Bamboo – Solidaridad East Africa (partnership page)", date: null },
    { outlet: "P4G Summit", title: "Meet the Nine Innovative Businesses Who Pitched Their Models at the P4G Summit", date: "October 2023" },
    { outlet: "NL Platform", title: "African Bamboo reduces emissions in construction sector", date: "7 July 2023" },
    { outlet: "ThePrint", title: "Bamboo can fix housing, climate crises. Even help world achieve net-zero goals", date: "11 February 2023" },
    { outlet: "World Economic Forum", title: "How bamboo can help solve the world housing and climate crises", date: "February 2023" },
    { outlet: "LinkedIn (Monika Pawlak)", title: "Bamboo supplements revitalization", date: null },
    { outlet: "Manufacturing Africa", title: "Pioneering Production of Green Construction Materials", date: null },
    { outlet: "YouTube", title: null, date: null },
    { outlet: "RVO", title: "Affordable Bamboo Housing Project (SBIR), Kenya", date: null },
    { outlet: "Energypedia", title: "Biomass-Powered Thermal Processing of Ethiopian Bamboo", date: null },
    { outlet: "USAID", title: "Powering Agriculture Innovations in Energy and Agriculture: African Bamboo (photo gallery)", date: null },
    { outlet: "Inc.", title: "USAID Powering Agriculture winners", date: "2013" },
    { outlet: "Inter Press Service", title: "Ethiopia Leads the Bamboo Revolution", date: "8 April 2013" },
    { outlet: "The Guardian", title: "Ethiopia’s bamboo opportunity", date: null },
  ] satisfies PressItem[],
};
