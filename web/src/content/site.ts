/**
 * Shared content, verbatim from African Bamboo's mockup ("AB website mockup
 * v2, Sitemap 7 Dec"). Placeholders the team left open are `null` and show
 * as "to confirm" (see components/ui/ToConfirm.tsx). Never fill them in.
 */
import { photos, type Img } from "@/content/media";

export const site = {
  name: "African Bamboo",
  url: "https://www.african-bamboo.com",
  description: "We build nature-based economies that create higher-value markets in the Eastern Afromontane Arc.",
  footerLine: "Building nature-based economies that create higher-value markets.",
  /** Places as given in the team's footer. */
  places: ["Addis Ababa, Ethiopia", "Delft, the Netherlands"],
  /**
   * Offices as African Bamboo publishes them: Delft from the footer of
   * african-bamboo.com, Addis Ababa from its LinkedIn page (sub-city only;
   * the street address is still to confirm).
   */
  offices: [
    { name: "African Bamboo BV", lines: ["Molengraaffsingel 12", "2629 JD Delft, the Netherlands"], complete: true },
    { name: "Addis Ababa", lines: ["Nefas Silk Lafto sub-city", "Addis Ababa, Ethiopia"], complete: false },
  ],
  email: null as string | null,
  linkedin: "https://www.linkedin.com/company/african-bamboo",
};

export type NavItem = { href: string; label: string; children?: { href: string; label: string; kicker?: string }[] };

export const nav: NavItem[] = [
  {
    href: "/about-us",
    label: "About us",
    children: [
      { href: "/about-us#mission", label: "Our Mission" },
      { href: "/about-us#vision", label: "Our Vision" },
      { href: "/about-us#evolution", label: "Our Evolution" },
      { href: "/about-us#team", label: "Our Team" },
    ],
  },
  { href: "/our-approach", label: "Our approach" },
  {
    href: "/solutions/1",
    label: "Our solutions",
    children: [
      { href: "/solutions/1", kicker: "Solution 01", label: "Permanence Through Community-Led Agroforestry" },
      { href: "/solutions/2", kicker: "Solution 02", label: "Bio-waste to Healthy Soils" },
      { href: "/solutions/3", kicker: "Solution 03", label: "Bio-composite Manufacturing Platform" },
    ],
  },
  { href: "/insights", label: "Insights" },
  { href: "/cop-32", label: "COP 32" },
];

export const footerGroups = [
  { title: "About", links: [{ href: "/about-us", label: "About us" }, { href: "/our-approach", label: "Our approach" }] },
  {
    title: "Our solutions",
    links: [
      { href: "/solutions/1", label: "Permanence Through Community-Led Agroforestry" },
      { href: "/solutions/2", label: "Bio-waste to Healthy Soils" },
      { href: "/solutions/3", label: "Bio-composite Manufacturing Platform" },
    ],
  },
  { title: "Explore", links: [{ href: "/insights", label: "Insights" }, { href: "/cop-32", label: "COP 32" }] },
  { title: "Connect", links: [{ href: "/contact-us", label: "Contact us" }, { href: site.linkedin, label: "LinkedIn" }] },
];

export const cta = {
  title: "Want to build a nature-based economy with us?",
  /** Home's wording; the inner pages add "the right person on". */
  textHome: "Tell us who you are and what you are looking for, and our team will get back to you.",
  text: "Tell us who you are and what you are looking for, and the right person on our team will get back to you.",
  action: "Contact us",
};

/* The approach: three pathways (Home and Our approach). ------------------ */

export const approach = {
  intro:
    "We build agroforestry-to-market value chains that integrates regenerative agroforestry, forest and soil carbon, biofertilizer and manufacturing technology into independently bankable pathways that together form a diversified, de-risked portfolio.",
  steps: [
    {
      n: 1,
      title: "Regenerative Agroforestry",
      text: "We design planting models around farm productivity and the landscape’s soil and water systems. Native highland bamboo and indigenous trees are integrated into existing crop and livestock systems, so the same hectare produces food, timber, and certified forest carbon credits.",
      problem: {
        title: "Fragmented, degrading highlands",
        text: "Smallholder farm plot size of an average 0.5 hectares, fragmented land tenure, land is farmed continuously with fallow and little tree cover, leaving soils eroded, nutrient-depleted and unable to hold water. Without a site-specific planting structure, Afromontane landscapes degrade faster than they can be restored.",
      },
      solution: { title: "Productivity-based Planting Models" },
    },
    {
      n: 2,
      title: "Forest Residue Based Biofertilizer",
      text: "We process residues that would otherwise be burned become biochar and biofertilizer, applied back to smallholder soils in a circular nutrient loop. It helps neutralize acidity, restores nutrients and organic matter, and reduces reliance on synthetic fertilizer, raising productivity at lower cost, with measurable soil organic carbon uplift in 3 to 5 years and durable carbon removal credits.",
      problem: {
        title: "Degraded acidic soils, diminishing returns",
        text: "Continuous cropping, burned residues and heavy synthetic fertilizer use have left highland soils acidic and stripped of nutrients and organic carbon. Each season smallholder farmers apply more to hold yields steady, driving costs up while productivity falls, and the soil carbon that could be rebuilt goes unmeasured.",
      },
      solution: { title: "Biochar-driven soil restoration" },
    },
    {
      n: 3,
      title: "Low-Carbon Manufacturing Technology",
      text: "We have developed proprietary technology with applied research institutions including Fraunhofer WKI and TU Delft that turns natural fiber into an engineered fiber composite. Dry thermal modification, high-pressure pressing and process residues used as biofuel keep production low-carbon.",
      problem: {
        title: "A high-value material without a market",
        text: "Bamboo is traded globally as a high-value construction material, yet across the Afromontane Arc it is still treated as a low-grade alternative to conventional timber. Without local processing standards or established markets, a fast-growing, renewable fiber stays undervalued and underused.",
      },
      solution: {
        title: "Low-carbon manufacturing technology",
        extra:
          "By licensing our IP, we lower the cost of producing high-performance bio-based materials and drive the adoption of cost-effective, sustainable building practices.",
      },
    },
  ],
  closing:
    "Our value chain integrates forest and soil carbon, biochar and low-carbon technology into independently bankable pathways for smallholder producers and anchor enterprises, together forming a diversified, de-risked investment portfolio.",
};

/* The solutions (Home, the solution pages, the header). ----------------- */

export type Field = { label: string; value: string };
/** value null = the team's "[X]": shown as "to confirm". */
export type Figure = { value: string | null; unit?: string; label: string };

export type Project = {
  n: string;
  title: string;
  location: string | null;
  locationNote?: string;
  text: string;
  fields: Field[];
  figures: Figure[];
  /** Partner names; those with a logo in media.ts show it. */
  partners: string[];
  photo: Img;
};

export type Solution = {
  id: 1 | 2 | 3;
  kicker: string;
  title: string;
  short: string;
  lede: string;
  photo: Img;
  mechanisms: { title: string; text: string }[];
  project: Project;
};

export const projects: Project[] = [
  {
    n: "01",
    title: "Community-Led Agroforestry",
    location: "Sidama & Oromia, Ethiopia",
    text: "Smallholder farmers, youth and women are organized into community-led producer groups that restore degraded highland plots with native bamboo and indigenous trees. Every plot is mapped and monitored, linking farmers to carbon and timber markets.",
    fields: [
      { label: "Species", value: "Highland bamboo and indigenous trees" },
      { label: "Standard", value: "Verra VM0047 (ARR)" },
    ],
    /* The home and approach pages give these figures; the solution page has [X]. */
    figures: [
      { value: "20,000", label: "hectares" },
      { value: "20,000", label: "smallholder farmers" },
      { value: "350,000", label: "tCO₂e/year" },
      { value: "315", label: "agroforestry service MSMEs and cooperatives" },
    ],
    partners: ["FCF India", "Sidama Bank", "OMO Bank", "DEG"],
    photo: photos.farmersGrove,
  },
  {
    n: "02",
    title: "Biochar Biofertilizer",
    location: "Sidama, Ethiopia",
    text: "Selective harvesting restores poorly managed smallholder bamboo, and the green waste is turned into biochar in closed-loop retort pyrolysis plants run by local enterprises. The biochar returns to the same farms as an affordable biofertilizer for acidic highland soils.",
    fields: [
      { label: "Feedstock", value: "Bamboo green waste" },
      { label: "Process", value: "Closed-loop retort pyrolysis" },
      { label: "Registry", value: "Isometric" },
    ],
    figures: [
      { value: null, unit: "t", label: "biochar" },
      { value: null, label: "smallholder farmers" },
      { value: null, label: "tCO₂e durable removal" },
    ],
    partners: ["Sidama Bank", "OMO Bank", "P4G", "RVO (Impact Clusters)"],
    photo: photos.biochar,
  },
  {
    n: "03",
    title: "Bio-Composite Manufacturing",
    location: "Hawassa, Ethiopia",
    locationNote: "location to confirm",
    text: "Our advanced manufacturing platform turns highland bamboo into high-performance natural fiber composite boards for construction, made with a low-carbon process at standardized quality.",
    fields: [
      { label: "Feedstock", value: "Highland bamboo" },
      { label: "Product", value: "Scrimber boards" },
    ],
    figures: [
      { value: null, unit: "m³", label: "boards produced" },
      { value: null, label: "licensing agreements" },
    ],
    partners: ["SECA", "Saint-Gobain", "Fletcher Building", "P4G", "USAID", "AfDB"],
    photo: photos.factory,
  },
];

export const projectsIntro = {
  title: "Explore our projects.",
  text: "Our projects put our three solutions to work across the Afromontane Arc, bringing smallholder farmers, local enterprises and partners together around clear, tracked targets, from planting to market.",
};

export const solutions: Solution[] = [
  {
    id: 1,
    kicker: "Solution 01",
    title: "Permanence Through Community-Led Agroforestry",
    short: "We aggregate fragmented smallholders, youth and women into organized, community-led producer and formulator groups.",
    lede: "We aggregate fragmented smallholders, youth and women into organized, community-led producer and formulator groups. We provide them with site-specific planting designs and inputs, technical training, digitized and traceable farm plots, and the market links that make them bankable.",
    photo: photos.sidamaFarmers,
    mechanisms: [
      { title: "Aggregation and governance", text: "Fragmented small-scale producers are organized into accountable, community-led groups." },
      { title: "Site-specific planting designs and inputs", text: "Models matched to each plot’s soil, water and farming system, with seedlings and inputs supplied." },
      { title: "Capacity building", text: "Technical skills training in planting, management and harvesting." },
      { title: "DMRV", text: "Every farm plot is mapped and digitized to ensure efficient performance tracking from planting through to harvest." },
      { title: "Market linkage and access to finance", text: "Secured buyers and a verifiable track record make producers and formulators bankable." },
    ],
    /* On the solution page the team left the figures as [X]. */
    project: {
      ...projects[0],
      figures: [
        { value: null, label: "hectares" },
        { value: null, label: "smallholder farmers" },
        { value: null, label: "tCO₂e (estimated)" },
      ],
    },
  },
  {
    id: 2,
    kicker: "Solution 02",
    title: "Bio-waste to Healthy Soils",
    short: "We carry out silviculture activities on smallholder plots, selectively harvesting up to 25% to restore agroforest health and productivity.",
    lede: "We carry out silviculture activities on smallholder plots, selectively harvesting up to 25% to restore agroforest health and productivity. The aggregated green waste is converted in closed-loop, retort-based pyrolysis plants into biochar, restoring soil, and establishing affordable biofertilizer market.",
    photo: photos.kilnGroup,
    mechanisms: [
      { title: "Sustainable harvest and aggregation", text: "Local enterprises selectively harvest up to 25% of poorly managed smallholder bamboo and collect the green waste for processing." },
      { title: "Feedstock aggregation", text: "Local enterprises collect bamboo residues from forests and farms under contracts for sustainable harvesting, aggregation and transport, creating a new income stream from biomass supply." },
      { title: "Biochar production", text: "Residues are converted into biochar by trained local operators, turning waste into a valuable soil input." },
      { title: "Blending and packaging", text: "Biochar is blended into biofertilizer and packaged for consistent, high-quality supply at scale." },
      { title: "Distribution", text: "Co-operative unions and local distributors deliver the product to smallholder farmers and agribusinesses." },
      { title: "Enterprise development", text: "Youth- and women-led businesses are trained to build commercially viable operations and create private-sector jobs." },
      { title: "Value chain finance", text: "A tailored finance model gives enterprises and co-operative unions the start-up and working capital each segment needs to operate competitively." },
    ],
    project: projects[1],
  },
  {
    id: 3,
    kicker: "Solution 03",
    title: "Bio-composite Manufacturing Platform",
    short: "We deploy a proprietary advanced manufacturing platform that turns bio-based resources into high-performance natural fiber composites for construction materials.",
    lede: "We deploy a proprietary advanced manufacturing platform that turns bio-based resources into high-performance natural fiber composites for construction materials.",
    photo: photos.decking,
    mechanisms: [
      { title: "Intensified processing and manufacturing protocols", text: "Proprietary know-how and standardized protocols for low-carbon, resource-efficient production at consistent quality." },
      { title: "Pressing technology", text: "Twice the throughput of the current industrial standard, with 50% energy savings over conventional pressing." },
      { title: "Resin technology", text: "Cuts resin use and costs by a third, with precise application for mass production." },
      { title: "Fiber valorization", text: "Cuts hemicellulose by up to 90% and raises lignin content by 50%, using 37% less energy than conventional wet processing." },
      { title: "Quality-by-Design", text: "Process analytical technology (PAT) and machine vision provide real-time quality control for zero-defect production." },
      { title: "Smart factory", text: "An automated control layer adapts production protocols and optimizes the supply chain in real time. For example, it adjusts oxygen and humidity during thermal modification without operator input, which also keeps critical process IP secure." },
    ],
    project: projects[2],
  },
];

export const solutionById = (id: number) => solutions.find((s) => s.id === id);

/* Partners and programs (Our approach). ---------------------------------- */
export const programPartners = ["DEG", "RVO (Impact Clusters)", "P4G", "SECA", "Saint-Gobain", "Isometric"];

export const impactAtScale: Figure[] = [
  { value: null, label: "hectares restored" },
  { value: null, label: "smallholder farmers" },
  { value: null, label: "tCO₂e sequestered and removed" },
  { value: null, label: "MSMEs" },
];
