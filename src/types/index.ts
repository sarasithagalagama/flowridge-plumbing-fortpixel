export type ServiceCategory =
  | "Repairs"
  | "Diagnostics"
  | "Installations"
  | "Maintenance"
  | "Commercial";

export type PropertyType =
  | "apartment"
  | "house"
  | "office"
  | "commercial";

export type JobComplexity = "basic" | "standard" | "complex";

export type ServiceTiming = "flexible" | "preferred" | "priority";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceOption {
  id: string;
  label: string;
  description: string;
  priceCents: number;
}

export interface ServiceRecord {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  description: string;
  overview: string;
  image: string;
  imageAlt: string;
  baseMinCents: number;
  baseMaxCents: number;
  estimatedDuration: string;
  supportedProperties: PropertyType[];
  complexityOptions: JobComplexity[];
  commonReasons: string[];
  assessmentProcess: string[];
  additionalOptions: ServiceOption[];
  relatedSlugs: string[];
  technicianSlugs: string[];
  faqs: ServiceFAQ[];
  featured?: boolean;
}

export interface TechnicianProfile {
  id: string;
  slug: string;
  name: string;
  focus: string;
  bio: string;
  approach: string;
  portraitImage: string;
  actionImage: string;
  portraitAlt: string;
  actionAlt: string;
  serviceSlugs: string[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedLabel: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedServiceSlugs: string[];
}

export interface EstimateBreakdown {
  baseMinCents: number;
  baseMaxCents: number;
  complexityMultiplier: number;
  propertyMultiplier: number;
  timingMultiplier: number;
  additionalOptionsCents: number;
  totalMinCents: number;
  totalMaxCents: number;
}
