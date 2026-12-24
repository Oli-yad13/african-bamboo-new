import siteContentRaw from '@/data/site-content.json';
import mediaSlotsRaw from '@/data/media-slots.json';

export interface MediaSlot {
  label: string;
  desc: string;
  url: string;
  alt: string;
}

export interface HeroSlide {
  num: string;
  slot: string;
  caption: string;
}

export interface ApproachItem {
  num: string;
  slot: string;
  title: string;
  problemTitle: string;
  problemText: string;
  solutionLabel: string;
  solutionParagraphs: string[];
}

export interface SolutionMechanism {
  slot: string;
  title: string;
  text: string;
}

export interface SolutionBenchmark {
  label: string;
  value: string;
  note?: string;
  pct?: number;
}

export interface SolutionItem {
  id: number;
  code: string;
  slot: string;
  title: string;
  shortIntro: string;
  fullIntro: string;
  benchmarks?: SolutionBenchmark[];
  mechanisms: SolutionMechanism[];
}

export interface ProjectItem {
  id: number;
  code: string;
  slot: string;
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
}

export interface PartnerItem {
  name: string;
  cat: string;
}

export interface TeamMember {
  name: string;
  role: string;
  dept: string;
  initials: string;
  bio: string;
}

export interface AdvisorItem {
  name: string;
  tag: string;
  bio: string;
}

export interface ArticleItem {
  date: string;
  type: string;
  title: string;
  summary: string;
  solutionId: number;
}

export interface NewsItem {
  outlet: string;
  title: string;
  date: string;
  url: string;
}

export interface SiteContent {
  heroSlides: HeroSlide[];
  approach: ApproachItem[];
  solutions: SolutionItem[];
  projects: ProjectItem[];
  partners: PartnerItem[];
  team: TeamMember[];
  supportTeam: string[];
  advisors: AdvisorItem[];
  articles: ArticleItem[];
  news: NewsItem[];
}

export const SITE_CONTENT = siteContentRaw as unknown as SiteContent;
export const DEFAULT_MEDIA_SLOTS = mediaSlotsRaw as Record<string, MediaSlot>;
