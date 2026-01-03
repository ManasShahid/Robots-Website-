import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AutoRefresh from "@/components/AutoRefresh";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ProductShowcase from "@/components/ProductShowcase";
import UseCases from "@/components/UseCases";
import Metrics from "@/components/Metrics";
import SafetyCompliance from "@/components/SafetyCompliance";
import DeveloperAPIs from "@/components/DeveloperAPIs";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import type {
  ContactContent,
  CtaContent,
  DeveloperContent,
  FeatureItem,
  FaqItem,
  FooterContent,
  HeroContent,
  MetricItem,
  ModelItem,
  PricingTier,
  SafetyItem,
  SeoContent,
  SocialLink,
  TestimonialItem,
  TrustedByItem,
  UseCaseItem,
} from "@/lib/contentTypes";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE ??
  process.env.NEOFORM_API_BASE ??
  "http://localhost:8000"
).replace(/\/$/, "");

type ContentMap = {
  hero?: HeroContent;
  trusted_by?: { items: TrustedByItem[] };
  features?: { items: FeatureItem[] };
  models?: { items: ModelItem[] };
  use_cases?: { items: UseCaseItem[] };
  metrics?: { items: MetricItem[] };
  safety?: { items: SafetyItem[] };
  testimonials?: { items: TestimonialItem[] };
  pricing?: { tiers: PricingTier[] };
  faq?: { items: FaqItem[] };
  cta?: CtaContent;
  developer?: DeveloperContent;
  footer?: FooterContent;
  social_links?: { items: SocialLink[] };
  contact?: ContactContent;
  seo?: SeoContent;
};

type ContentRecord = {
  key: string;
  data: unknown;
};

const fallbackDescription =
  "Humanoid robotics platform for safe, scalable, real-world operations.";

const normalizeUrl = (url?: string | null) => {
  if (!url) {
    return null;
  }
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  if (url.startsWith("/")) {
    return `${API_BASE}${url}`;
  }
  return `${API_BASE}/${url}`;
};

async function fetchContentMap(): Promise<ContentMap> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/content`, {
      cache: "no-store",
    });
    if (!response.ok) {
      return {};
    }
    const records = (await response.json()) as ContentRecord[];
    return records.reduce<ContentMap>((accumulator, record) => {
      accumulator[record.key as keyof ContentMap] = record.data as never;
      return accumulator;
    }, {});
  } catch (error) {
    return {};
  }
}

async function fetchContent<T>(key: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/content/${key}`, {
      cache: "no-store",
    });
    if (!response.ok) {
      return null;
    }
    const record = (await response.json()) as { data: T };
    return record.data;
  } catch (error) {
    return null;
  }
}

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchContent<SeoContent>("seo");
  const title = seo?.title ?? "NEOFORM Robotics";
  const description = seo?.description ?? fallbackDescription;
  const ogImage = normalizeUrl(seo?.og_image_url ?? null);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function Home() {
  const content = await fetchContentMap();

  const hero =
    content.hero && content.hero.image_url
      ? { ...content.hero, image_url: normalizeUrl(content.hero.image_url) }
      : content.hero;

  const trustedBy = content.trusted_by?.items?.map((item) => ({
    ...item,
    logo_url: normalizeUrl(item.logo_url ?? null),
  }));

  const testimonials = content.testimonials?.items?.map((item) => ({
    ...item,
    avatar_url: normalizeUrl(item.avatar_url ?? null),
  }));

  const features = content.features?.items;
  const models = content.models?.items;
  const useCases = content.use_cases?.items;
  const metrics = content.metrics?.items;
  const safety = content.safety?.items;
  const pricing = content.pricing?.tiers;
  const faqItems = content.faq?.items;
  const cta = content.cta;
  const developer = content.developer;
  const footer = content.footer;
  const socialLinks = content.social_links?.items;
  const contact = content.contact;

  return (
    <div className="relative isolate min-h-screen">
      <AutoRefresh />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[160px]" />
        <div className="absolute top-[20%] right-0 h-[360px] w-[360px] rounded-full bg-blue-600/20 blur-[160px]" />
        <div className="absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-cyan-400/10 blur-[140px]" />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero hero={hero} trustedBy={trustedBy} />
        <Features items={features} />
        <ProductShowcase items={models} />
        <UseCases items={useCases} />
        <Metrics items={metrics} />
        <SafetyCompliance items={safety} />
        <DeveloperAPIs content={developer} />
        <Testimonials items={testimonials} />
        <Pricing tiers={pricing} />
        <FAQ items={faqItems} />
        <CTA content={cta} />
      </main>
      <Footer footer={footer} social={socialLinks} contact={contact} />
    </div>
  );
}
