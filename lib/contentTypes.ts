export type HeroContent = {
  badge_text: string;
  headline: string;
  subheadline: string;
  primary_cta_label: string;
  primary_cta_url: string;
  secondary_cta_label: string;
  secondary_cta_url: string;
  image_url?: string | null;
};

export type TrustedByItem = {
  name: string;
  logo_url?: string | null;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: string;
};

export type UseCaseItem = {
  title: string;
  description: string;
  icon: string;
};

export type MetricItem = {
  label: string;
  value: string;
  note: string;
};

export type ModelSpecItem = {
  label: string;
  value: string;
};

export type ModelItem = {
  id?: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  specs: ModelSpecItem[];
};

export type SafetyItem = {
  title: string;
  detail: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar_url?: string | null;
};

export type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type CtaContent = {
  headline: string;
  subheadline: string;
  primary_label: string;
  primary_url: string;
  secondary_label: string;
  secondary_url: string;
};

export type SeoContent = {
  title: string;
  description: string;
  og_image_url?: string | null;
};

export type ContactContent = {
  email: string;
  phone: string;
  address: string;
  sales_form_url?: string | null;
};

export type FooterLink = {
  label: string;
  url: string;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export type FooterContent = {
  tagline: string;
  columns: FooterColumn[];
  copyright: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type DeveloperCard = {
  title: string;
  description: string;
};

export type DeveloperContent = {
  headline: string;
  subheadline: string;
  code_sample: string;
  tags: string[];
  cards: DeveloperCard[];
};
