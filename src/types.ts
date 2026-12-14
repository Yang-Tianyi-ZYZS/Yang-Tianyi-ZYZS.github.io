export type Locale = 'zh' | 'en' | 'ja';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  zh: string;
  en: string;
  ja: string;
}

export type PublicationType = 'journal' | 'conference';
export type ResearchTopic = 'bcg' | 'radar' | 'mrept' | 'digital-health' | 'fem';

export interface Publication {
  id: string;
  putCode: string;
  title: string;
  authors: string[];
  venue: string;
  publisher: string;
  type: PublicationType;
  year: number;
  month?: number;
  volume?: string;
  issue?: string;
  pages?: string;
  /** Omit when no public DOI exists. Do not invent one. */
  doi?: string;
  oaUrl?: string;
  /** Official conference homepage. Not an abstract PDF or a DOI page. */
  conferenceUrl?: string;
  featuredRank: 1 | 2 | null;
  isFirstAuthor: boolean;
  topic: ResearchTopic;
  tags: string[];
  highlight: LocalizedText;
}

export interface TimelineEntry {
  id: string;
  category: 'employment' | 'education';
  period: LocalizedText;
  institution: LocalizedText;
  department?: LocalizedText;
  role: LocalizedText;
  location?: LocalizedText;
  url?: string;
  emblem?: string;
  emblemAlt?: LocalizedText;
  highlight?: 'current' | 'nankai';
  badge?: LocalizedText;
  /** Official school motto, shown beside the institution name. */
  motto?: LocalizedText;
  note?: LocalizedText;
}

export interface ResearchArea {
  id: ResearchTopic;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  keywords: LocalizedText[];
}

export type SocialIconKey = 'orcid' | 'researchgate' | 'github' | 'lab' | 'email';

export interface SocialLink {
  key: SocialIconKey;
  label: LocalizedText;
  href: string;
  value: string;
  external: boolean;
}
