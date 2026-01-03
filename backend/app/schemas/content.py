from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class HeroContent(BaseModel):
    badge_text: str
    headline: str
    subheadline: str
    primary_cta_label: str
    primary_cta_url: str
    secondary_cta_label: str
    secondary_cta_url: str
    image_url: str | None = None


class FeatureItem(BaseModel):
    title: str
    description: str
    icon: str


class FeaturesContent(BaseModel):
    items: list[FeatureItem]


class UseCaseItem(BaseModel):
    title: str
    description: str
    icon: str


class UseCasesContent(BaseModel):
    items: list[UseCaseItem]


class MetricItem(BaseModel):
    label: str
    value: str
    note: str


class MetricsContent(BaseModel):
    items: list[MetricItem]


class SafetyItem(BaseModel):
    title: str
    detail: str


class SafetyContent(BaseModel):
    items: list[SafetyItem]


class ModelSpecItem(BaseModel):
    label: str
    value: str


class ModelItem(BaseModel):
    name: str
    tagline: str
    description: str
    highlights: list[str] = Field(default_factory=list)
    specs: list[ModelSpecItem] = Field(default_factory=list)


class ModelsContent(BaseModel):
    items: list[ModelItem]


class TrustedItem(BaseModel):
    name: str
    logo_url: str | None = None


class TrustedByContent(BaseModel):
    items: list[TrustedItem]


class TestimonialItem(BaseModel):
    quote: str
    name: str
    role: str
    company: str
    avatar_url: str | None = None


class TestimonialsContent(BaseModel):
    items: list[TestimonialItem]


class PricingTier(BaseModel):
    name: str
    price: str
    cadence: str
    description: str
    features: list[str]
    cta: str
    highlighted: bool = False


class PricingContent(BaseModel):
    tiers: list[PricingTier]


class FaqItem(BaseModel):
    question: str
    answer: str


class FaqContent(BaseModel):
    items: list[FaqItem]


class CtaContent(BaseModel):
    headline: str
    subheadline: str
    primary_label: str
    primary_url: str
    secondary_label: str
    secondary_url: str


class SeoContent(BaseModel):
    title: str
    description: str
    og_image_url: str | None = None


class ContactContent(BaseModel):
    email: str
    phone: str
    address: str
    sales_form_url: str | None = None


class FooterLink(BaseModel):
    label: str
    url: str


class FooterColumn(BaseModel):
    title: str
    links: list[FooterLink]


class FooterContent(BaseModel):
    tagline: str
    columns: list[FooterColumn]
    copyright: str


class SocialLink(BaseModel):
    label: str
    url: str


class SocialLinksContent(BaseModel):
    items: list[SocialLink]


class DeveloperCard(BaseModel):
    title: str
    description: str


class DeveloperContent(BaseModel):
    headline: str
    subheadline: str
    code_sample: str
    tags: list[str]
    cards: list[DeveloperCard]


class ContentRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    key: str
    data: dict
    updated_at: datetime | None = None


class ContentUpdate(BaseModel):
    data: dict


CONTENT_SCHEMAS: dict[str, type[BaseModel]] = {
    "hero": HeroContent,
    "features": FeaturesContent,
    "models": ModelsContent,
    "use_cases": UseCasesContent,
    "metrics": MetricsContent,
    "safety": SafetyContent,
    "trusted_by": TrustedByContent,
    "testimonials": TestimonialsContent,
    "pricing": PricingContent,
    "faq": FaqContent,
    "cta": CtaContent,
    "seo": SeoContent,
    "contact": ContactContent,
    "footer": FooterContent,
    "social_links": SocialLinksContent,
    "developer": DeveloperContent,
}


def validate_content(key: str, data: dict) -> BaseModel:
    schema = CONTENT_SCHEMAS.get(key)
    if not schema:
        raise ValueError("Unsupported content key")
    return schema.model_validate(data)