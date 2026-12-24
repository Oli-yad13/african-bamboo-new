/**
 * About us, verbatim from African Bamboo's mockup ("06-about-us.html").
 * `null` is a placeholder the team left open ([Photo to come], [Role and
 * years to add], [surname to confirm] …) and renders as "to confirm".
 * The evolution uses the team's "Option A (fuller)" text.
 */
import { people, photos, type Img } from "@/content/media";

export const mission = {
  kicker: "About us · Our mission",
  title:
    "The Afromontane Arc, with 4.2 million hectares of native tree range, is one of Africa's largest untapped opportunities and a coherent, high-impact investment thesis.",
  text: "We are here to build four interconnected serviceable markets to create a diversified and de-risked revenue engine.",
};

export const vision = {
  kicker: "Our vision",
  quote:
    "We share a vision of thriving, climate-resilient economies driven by community-led operations, innovative low-carbon technologies, and productive, ecologically robust landscapes.",
  attribution: "Khalid and Rania Duri, co-founders",
  /* The portraits already appear under Leadership; the vision gets the land it describes. */
  photo: photos.highlandDusk,
};

export const evolution = {
  kicker: "Our evolution",
  opening:
    "We started our journey as a forest-to-market operator, using our proprietary technology to turn highland bamboo, an abundant renewable resource, into high-performance finished goods.",
  turn: "But you cannot outperform your ecosystem.",
  body: [
    "So we built a market-oriented ecosystem around our production, adding new business models alongside manufacturing to strengthen our global business environment and de-risk our business.",
    "We organized smallholder farmers into cooperatives with planting material, digital monitoring and committed buyers, turning underused bamboo into a productive asset. We turned the residues from our forest operations into a new revenue stream: biochar biofertilizer for acidic highland soils. On top of both, the additional carbon stored in our forests and soils becomes a further revenue stream.",
  ],
  close: "Each of these business models earns its own revenue. Together, they make African Bamboo more diversified and more resilient.",
};

/** "The team that shaped African Bamboo": the journey carousel. */
export type JourneyPerson = {
  name: string;
  /** true where the team wrote "[surname to confirm]". */
  surnameToConfirm?: boolean;
  /** null: "[Role and years to add]" / "[Role, years and country to add]". */
  note: string | null;
  photo: Img;
};

export const journey = {
  kicker: "Our team",
  title: "The team that shaped African Bamboo.",
  people: [
    { name: "Goran Schmidt", note: "University of Hamburg", photo: people.goran },
    { name: "Felix Böck", note: "University of British Columbia", photo: people.felix },
    { name: "Hochschule Rosenheim team", note: "Germany", photo: people.rosenheim },
    { name: "Ben Jarvis", note: "Chief Forestry and Sustainability Officer (2018 to 2023)", photo: people.ben },
    { name: "Nils Knüppel", note: null, photo: people.nils },
    { name: "Edu Richard", note: null, photo: people.edu },
    { name: "Elena", surnameToConfirm: true, note: null, photo: people.elena },
  ] satisfies JourneyPerson[],
};

export type Person = {
  name: string;
  role: string;
  bio: string;
  /** null: "[Photo to come]", shown as a monogram. */
  photo: Img | null;
};

export const leadership = {
  title: "Leadership",
  people: [
    {
      name: "Khalid Duri",
      role: "Co-Founder and CEO",
      bio: "Khalid Duri co-founded African Bamboo in 2012 with his sister, Rania Duri, and leads the company’s strategy, fundraising, and investor relations from the Netherlands. He brings more than 20 years of experience, including 14 years founding and leading Blue Nile Furniture Factory and earlier work as a design engineer.",
      photo: people.khalid,
    },
    {
      name: "Rania Duri",
      role: "Co-Founder, COO",
      bio: "Rania Duri co-founded African Bamboo in 2012 with her brother, Khalid Duri, and serves as Chief Operating Officer, overseeing the company’s day-to-day operations and its scale-up. She brings an extensive career in international development with UNICEF, the International Labour Organization, and UNDP, and studied at New York University.",
      photo: people.rania,
    },
    {
      name: "Mohamedamin Sultan",
      role: "Growth and Carbon Commercial Lead",
      bio: "Mohamedamin Sultan leads growth and carbon commercial activities at African Bamboo, developing relationships with carbon buyers and partners and converting new opportunities into projects. He holds a BSc in Computer Science from Glasgow Caledonian University, completed through the African Leadership College.",
      photo: null,
    },
  ] satisfies Person[],
};

export const experts = {
  title: "Key experts",
  groups: [
    {
      title: "Carbon and dMRV",
      people: [
        {
          name: "Sidharth Vinod",
          role: "Head of Carbon and MRV",
          bio: "Sidharth Vinod heads carbon and MRV at African Bamboo, managing the company’s emission reduction purchase agreements and its Verra ARR project to ensure that activities on the ground translate into credits ready for buyers.",
          photo: null,
        },
        {
          name: "Abdunaser Bedri",
          role: "Forest Science Lead",
          bio: "Abdunaser Bedri leads forest science at African Bamboo, designing native species mixes that sequester carbon while protecting biodiversity.",
          photo: null,
        },
        {
          name: "Helen Atelabachew",
          role: "Geospatial and MRV Data Lead",
          bio: "Helen Atelabachew leads geospatial and MRV data at African Bamboo, mapping and tracking the farm plots and forest areas that underpin the company’s monitoring and carbon reporting.",
          photo: null,
        },
        {
          name: "Mahlet Aklilu",
          role: "Remote Sensing and Monitoring Officer",
          bio: "Mahlet Aklilu is a remote sensing and monitoring officer at African Bamboo, using satellite imagery to track restoration progress across the company’s project areas.",
          photo: null,
        },
      ],
    },
    {
      title: "Field and Communities",
      people: [
        {
          name: "Dereje Kebede",
          role: "Partnerships and Safeguards Lead",
          bio: "Dereje Kebede leads partnerships and safeguards at African Bamboo, bringing together government bodies, cooperatives, and smallholder farmers around the company’s projects in Sidama and Oromia.",
          photo: null,
        },
        {
          name: "Zerihun Kassa",
          role: "Restoration and Nursery Lead",
          bio: "Zerihun Kassa leads restoration and nursery operations at African Bamboo, ensuring that the right seedlings are raised and planted in the right locations.",
          photo: null,
        },
        {
          name: "Behaylu Abreha",
          role: "Nursery Manager",
          bio: "Behaylu Abreha manages African Bamboo’s nurseries, which raise the native bamboo and indigenous tree seedlings planted by smallholder farmers.",
          photo: null,
        },
        {
          name: "Kiya Girma",
          role: "Farmer Livelihoods and Agroforestry Associate",
          bio: "Kiya Girma supports farmer livelihoods at African Bamboo, helping smallholder farmers and local enterprises generate a steady income from restored land through agroforestry.",
          photo: null,
        },
      ],
    },
    {
      title: "Manufacturing and Innovation",
      people: [
        {
          name: "Sampson Ogyiri",
          role: "Head of Production",
          bio: "Sampson Ogyiri heads production at African Bamboo and helped develop and scale the manufacturing technology that converts highland bamboo into engineered scrimber boards.",
          photo: null,
        },
        {
          name: "Gulelat Gatew",
          role: "Research and Development Manager",
          bio: "Gulelat Gatew leads research and development at African Bamboo, focusing on the improvement of the company’s products and manufacturing processes.",
          photo: null,
        },
      ],
    },
    {
      title: "Finance and Compliance",
      people: [
        {
          name: "Yetinayet Tenaw",
          role: "Finance and Compliance Manager",
          bio: "Yetinayet Tenaw leads finance and compliance at African Bamboo, overseeing budgeting, financial reporting, and compliance across the company and its donor-funded projects.",
          photo: null,
        },
      ],
    },
  ] satisfies { title: string; people: Person[] }[],
};

export const widerTeam = {
  title: "The wider team",
  people: [
    { name: "Kassa Toshe", role: "Field Restoration Associate" },
    { name: "Kiros Damtew", role: "Glue Section Supervisor" },
    { name: "Meron Sileshi", role: "PR & Communications Lead" },
    { name: "Bezawit Assegid", role: "Content and Impact Storytelling Associate" },
    { name: "Eyosias Semere", role: "Graphic Designer and Photographer" },
  ],
};

export const advisors = {
  kicker: "Our advisors",
  title: "Our Board of Advisors",
  text: "Our advisors guide African Bamboo’s growth with experience in business, law, finance, and leadership.",
  people: [
    {
      initials: "MD",
      name: "Munir Duri",
      bio: "Munir Duri is General Manager of Kifiya Technologies and a former Managing Director of Coca-Cola Ethiopia, bringing experience of building and leading businesses in Ethiopia.",
    },
    {
      initials: "SK",
      name: "Sanford Krieger",
      bio: "Sanford Krieger is Managing Director and General Counsel at Cranemere, a global holding company, bringing legal and corporate experience to African Bamboo.",
    },
    {
      initials: "AK",
      name: "Dr. Ahmed Kellow",
      bio: "Dr. Ahmed Kellow is a former CEO of Ethiopian Airlines and a former Chair of Coca-Cola Ethiopia, bringing senior leadership experience to African Bamboo.",
    },
    {
      initials: "AA",
      name: "Amal Abob",
      bio: "Amal Abob is a trader and analyst at Pamplona Capital Management and a former associate director at Bear Stearns, bringing investment and finance experience to African Bamboo.",
    },
  ],
};

/** Initials for a monogram tile ("Dr." and the like are skipped). */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => !/\.$/.test(w))
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
