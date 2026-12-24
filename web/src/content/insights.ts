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
  /** The article itself, found and checked on the outlet's site (Dec 2026). */
  href?: string;
};

export const press = {
  kicker: "In the news",
  title: "Where African Bamboo has been featured.",
  items: [
    { outlet: "The Africa Report", title: "African Bamboo bets on carbon credits to scale up Ethiopia operations", date: null, href: "https://www.theafricareport.com/323902/african-bamboo-bets-on-carbon-credits-to-scale-up-ethiopia-operations/" },
    { outlet: "Addis Insight", title: "Transformative Afforestation Project in Ethiopia Listed on Verra", date: "5 September 2024", href: "https://addisinsight.net/2024/09/05/transformative-afforestation-project-in-ethiopia-listed-on-verra" },
    { outlet: "P4G", title: "African Bamboo case study", date: "13 November 2024", href: "https://p4gpartnerships.org/african-bamboo-case-study" },
    { outlet: "P4G", title: "African Bamboo – Solidaridad East Africa (partnership page)", date: null, href: "https://p4gpartnerships.org/african-bamboo-solidaridad-east-africa" },
    { outlet: "P4G Summit", title: "Meet the Nine Innovative Businesses Who Pitched Their Models at the P4G Summit", date: "4 October 2023", href: "https://p4gpartnerships.org/news-events/meet-nine-innovative-businesses-who-pitched-their-models-p4g-summit" },
    { outlet: "NL Platform", title: "African Bamboo reduces emissions in construction sector", date: "7 July 2023", href: "https://nlplatform.com/articles/african-bamboo-reduces-emissions-construction-sector" },
    { outlet: "ThePrint", title: "Bamboo can fix housing, climate crises. Even help world achieve net-zero goals", date: "11 February 2023", href: "https://theprint.in/environment/bamboo-can-fix-housing-climate-crises-even-help-world-achieve-net-zero-goals/1366534/" },
    { outlet: "World Economic Forum", title: "How bamboo can help solve the world housing and climate crises", date: "February 2023", href: "https://www.weforum.org/stories/2023/02/bamboo-construction-housing-climate/" },
    { outlet: "LinkedIn (Monika Pawlak)", title: "Bamboo Supplements for Revitalization", date: "17 November 2020", href: "https://www.linkedin.com/pulse/bamboo-supplements-revitalization-monika-pawlak" },
    { outlet: "Manufacturing Africa", title: "Pioneering Production of Green Construction Materials", date: null, href: "https://manufacturingafrica.org/documents/pioneering-production-of-green-construction-materials/" },
    { outlet: "YouTube (Manufacturing Africa)", title: "African Bamboo Ethiopia", date: null, href: "https://www.youtube.com/watch?v=yQQAFtoBEPM" },
    { outlet: "RVO", title: "Affordable Bamboo Housing Project (SBIR), Kenya", date: null, href: "https://www.rvo.nl/subsidies-financiering/sbir/abc/bouw-publieke-ruimte-gezondheidssector-afrika/publieke-0" },
    { outlet: "Energypedia", title: "Biomass-Powered Thermal Processing of Ethiopian Bamboo", date: null, href: "https://energypedia.info/wiki/Biomass-Powered_Thermal_Processing_of_Ethiopian_Bamboo" },
    { outlet: "USAID", title: "Powering Agriculture Innovations in Energy and Agriculture: African Bamboo (photo gallery)", date: null, href: "https://2012-2017.usaid.gov/news-information/photo-gallery/powering-agriculture-innovations-energy-and-agriculture-african" },
    { outlet: "Inc.", title: "USAID Powering Agriculture winners", date: "2013", href: "https://www.inc.com/issie-lapowsky/usaid-powering-agriculture-challenge.html" },
    { outlet: "Inter Press Service", title: "Ethiopia Leads the Bamboo Revolution", date: "8 April 2013", href: "https://www.ipsnews.net/?p=117794" },
    { outlet: "The Guardian", title: "Ethiopia’s bamboo opportunity", date: null },
  ] satisfies PressItem[],
};
