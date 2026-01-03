from __future__ import annotations

from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.site_content import SiteContent
from app.schemas.content import validate_content

DEFAULT_CONTENT: dict[str, dict[str, Any]] = {
    "hero": {
        "badge_text": "Autonomous humanoids for real work",
        "headline": "Humanoid robotics that deliver precision, safety, and scale.",
        "subheadline": (
            "NEOFORM Robotics deploys intelligent humanoids that integrate into existing operations "
            "in weeks, not years. On-device AI, adaptive dexterity, and fleet orchestration included."
        ),
        "primary_cta_label": "Book Demo",
        "primary_cta_url": "#contact",
        "secondary_cta_label": "Watch Video",
        "secondary_cta_url": "#models",
        "image_url": None,
    },
    "trusted_by": {
        "items": [
            {"name": "Axiom Dynamics", "logo_url": None},
            {"name": "Kairo Logistics", "logo_url": None},
            {"name": "Helix Automotive", "logo_url": None},
            {"name": "MedAxis Group", "logo_url": None},
            {"name": "Vertex Labs", "logo_url": None},
        ]
    },
    "features": {
        "items": [
            {
                "title": "Perception stack",
                "description": (
                    "Multi-modal vision fuses depth, thermal, and acoustic signals for robust scene awareness."
                ),
                "icon": "Eye",
            },
            {
                "title": "Dexterity",
                "description": "Fine motor control and adaptive grasping tuned for delicate, varied materials.",
                "icon": "Hand",
            },
            {
                "title": "Safety envelope",
                "description": "Real-time force limits, proximity sensing, and certified safety behaviors.",
                "icon": "ShieldCheck",
            },
            {
                "title": "Fleet management",
                "description": "Coordinate task queues, charge cycles, and health monitoring across sites.",
                "icon": "Network",
            },
            {
                "title": "On-device AI",
                "description": "Low-latency inference with private data handling and edge-first autonomy.",
                "icon": "Brain",
            },
            {
                "title": "Human override",
                "description": "Remote teleoperation and audit trails for every critical decision point.",
                "icon": "UserCheck",
            },
        ]
    },
    "models": {
        "items": [
            {
                "name": "NEO-1",
                "tagline": "Industrial reliability",
                "description": (
                    "Designed for repeatable, high throughput tasks where uptime and precision are non-negotiable."
                ),
                "highlights": ["28 kg payload", "1.6 m reach", "8.5 hr hot-swap battery"],
                "specs": [
                    {"label": "Payload", "value": "28 kg"},
                    {"label": "Reach", "value": "1.6 m"},
                    {"label": "Actuation", "value": "Torque dense harmonic drives"},
                    {"label": "Vision", "value": "360 deg stereo plus depth"},
                    {"label": "Compute", "value": "72 TOPS on-device"},
                    {"label": "Ingress", "value": "IP54 sealed"},
                ],
            },
            {
                "name": "NEO-2",
                "tagline": "Human collaborative",
                "description": (
                    "Optimized for shared workspaces with adaptive grasping and safe proximity awareness."
                ),
                "highlights": ["32 kg payload", "1.8 m reach", "11 hr hot-swap battery"],
                "specs": [
                    {"label": "Payload", "value": "32 kg"},
                    {"label": "Reach", "value": "1.8 m"},
                    {"label": "Hands", "value": "24 dof tactile dexterity"},
                    {"label": "Vision", "value": "LiDAR plus stereo fusion"},
                    {"label": "Compute", "value": "94 TOPS on-device"},
                    {"label": "Safety", "value": "Dynamic speed and separation"},
                ],
            },
            {
                "name": "NEO-X",
                "tagline": "Frontier autonomy",
                "description": (
                    "Research grade platform for advanced autonomy, multi-agent collaboration, and lab automation."
                ),
                "highlights": ["40 kg payload", "2.0 m reach", "14 hr smart battery"],
                "specs": [
                    {"label": "Payload", "value": "40 kg"},
                    {"label": "Reach", "value": "2.0 m"},
                    {"label": "Compute", "value": "128 TOPS on-device"},
                    {"label": "Sensing", "value": "Thermal, acoustic, depth, IMU"},
                    {"label": "Networking", "value": "Private 5G mesh ready"},
                    {"label": "Override", "value": "Human in the loop protocols"},
                ],
            },
        ]
    },
    "use_cases": {
        "items": [
            {
                "title": "Manufacturing",
                "description": "Precision assembly, inspection, and line changeovers with zero downtime.",
                "icon": "Settings",
            },
            {
                "title": "Warehousing",
                "description": "Inbound sorting, pallet handling, and inventory checks at all hours.",
                "icon": "Package",
            },
            {
                "title": "Healthcare assistance",
                "description": "Safe material transport, room prep, and staff support without disruption.",
                "icon": "HeartPulse",
            },
            {
                "title": "Retail ops",
                "description": "Backroom replenishment, shelf scans, and customer support workflows.",
                "icon": "ShoppingBag",
            },
            {
                "title": "Security patrol",
                "description": "Autonomous patrols with anomaly detection and human handoff.",
                "icon": "Shield",
            },
            {
                "title": "Lab automation",
                "description": "Sample handling, sterile setup, and repetitive lab tasks at scale.",
                "icon": "FlaskConical",
            },
        ]
    },
    "metrics": {
        "items": [
            {"label": "Fleet uptime", "value": "99.98%", "note": "24/7 monitored operations"},
            {"label": "Active deployments", "value": "1,200+", "note": "Across 18 regions"},
            {"label": "Safety incidents", "value": "0.002", "note": "per 10k hours"},
            {"label": "Energy efficiency", "value": "38%", "note": "lower draw vs legacy automation"},
        ]
    },
    "safety": {
        "items": [
            {"title": "ISO 13482", "detail": "Personal care robot safety baseline"},
            {"title": "IEC 61508", "detail": "Functional safety for electronic systems"},
            {"title": "UL 3300", "detail": "Service robotics certification program"},
        ]
    },
    "developer": {
        "headline": "Orchestrate fleets with clean APIs.",
        "subheadline": (
            "Integrate NEOFORM into your existing stack with secure SDKs, webhooks, and telemetry "
            "streams built for reliability."
        ),
        "code_sample": (
            "import { Neoform } from \"@neoform/sdk\";\n\n"
            "const client = new Neoform({ token: process.env.NEOFORM_KEY });\n\n"
            "const task = await client.fleet.deploy({\n"
            "  model: \"NEO-2\",\n"
            "  zone: \"Warehouse-7\",\n"
            "  workflow: \"pallet-inbound\",\n"
            "});\n\n"
            "const telemetry = await client.fleet.stream(\"NEO-2\");"
        ),
        "tags": ["TypeScript SDK", "Python SDK", "ROS 2 bridge"],
        "cards": [
            {"title": "Realtime telemetry", "description": "Stream fleet health and task analytics with sub-second latency."},
            {"title": "Edge-first data", "description": "Keep sensitive data on-device while syncing only what you need."},
            {"title": "Secure integrations", "description": "OAuth, audit trails, and SOC-ready access controls baked in."},
        ],
    },
    "testimonials": {
        "items": [
            {
                "quote": "NEOFORM cut our line changeover time by 42 percent while meeting every safety audit.",
                "name": "Dr. Leila Morgan",
                "role": "VP Robotics",
                "company": "Orion Automotive",
                "avatar_url": None,
            },
            {
                "quote": "The on-device AI stack keeps latency low enough for delicate handling in our pharma labs.",
                "name": "Rafael Chen",
                "role": "Head of Automation",
                "company": "Helix Bioworks",
                "avatar_url": None,
            },
            {
                "quote": "Fleet orchestration replaced three siloed vendors with one cohesive humanoid platform.",
                "name": "Avery Singh",
                "role": "Director of Operations",
                "company": "Kairo Logistics",
                "avatar_url": None,
            },
        ]
    },
    "pricing": {
        "tiers": [
            {
                "name": "Pilot",
                "price": "$48k",
                "cadence": "per robot/year",
                "description": "Validate workflows with a dedicated launch team and safety mapping.",
                "features": ["2 robots included", "On-site commissioning", "Safety baseline", "API access"],
                "cta": "Start Pilot",
                "highlighted": False,
            },
            {
                "name": "Scale",
                "price": "$120k",
                "cadence": "per robot/year",
                "description": "Expand across facilities with fleet orchestration and predictive maintenance.",
                "features": ["Up to 20 robots", "24/7 fleet ops", "Custom task library", "SLA-backed uptime"],
                "cta": "Scale with NEOFORM",
                "highlighted": True,
            },
            {
                "name": "Enterprise",
                "price": "Custom",
                "cadence": "tailored",
                "description": "Global deployments with compliance support and co-development.",
                "features": ["Unlimited robots", "Dedicated compliance lead", "Custom hardware SKUs", "Joint R&D"],
                "cta": "Contact Sales",
                "highlighted": False,
            },
        ]
    },
    "faq": {
        "items": [
            {
                "question": "How quickly can NEOFORM deploy?",
                "answer": "Most pilots go live in four to six weeks including safety mapping, staff training, and integration.",
            },
            {
                "question": "Do you support human override controls?",
                "answer": "Yes. Every model includes multi-modal override, remote teleoperation, and audit trails.",
            },
            {
                "question": "What infrastructure is required?",
                "answer": "NEOFORM runs on standard industrial power with optional 5G or private LTE connectivity.",
            },
            {
                "question": "How is data handled?",
                "answer": "Perception runs on-device. Only telemetry and alerts are streamed to the fleet console.",
            },
            {
                "question": "Can I integrate with existing WMS or MES systems?",
                "answer": "Yes. We provide secure APIs, webhooks, and pre-built adapters for common systems.",
            },
        ]
    },
    "cta": {
        "headline": "Book a live demo with our robotics team.",
        "subheadline": (
            "See a NEOFORM fleet coordinate in real time, validate safety protocols, and map your first workflow."
        ),
        "primary_label": "Book Demo",
        "primary_url": "#contact",
        "secondary_label": "Explore APIs",
        "secondary_url": "#developer",
    },
    "seo": {
        "title": "NEOFORM Robotics",
        "description": "Humanoid robotics platform for safe, scalable, real-world operations.",
        "og_image_url": None,
    },
    "contact": {
        "email": "sales@neoform.ai",
        "phone": "+1-555-0142",
        "address": "218 Meridian Loop, San Jose, CA",
        "sales_form_url": None,
    },
    "footer": {
        "tagline": "Premium humanoid robotics engineered for reliability, safety, and real-world scale.",
        "columns": [
            {
                "title": "Product",
                "links": [
                    {"label": "Platform", "url": "#platform"},
                    {"label": "Models", "url": "#models"},
                    {"label": "Use Cases", "url": "#use-cases"},
                    {"label": "Developers", "url": "#developer"},
                ],
            },
            {
                "title": "Company",
                "links": [
                    {"label": "About", "url": "#"},
                    {"label": "Careers", "url": "#"},
                    {"label": "Press", "url": "#"},
                    {"label": "Security", "url": "#"},
                ],
            },
            {
                "title": "Resources",
                "links": [
                    {"label": "Documentation", "url": "#"},
                    {"label": "Safety", "url": "#safety"},
                    {"label": "Case Studies", "url": "#"},
                    {"label": "Contact", "url": "#contact"},
                ],
            },
        ],
        "copyright": "Copyright 2032 NEOFORM Robotics. All rights reserved.",
    },
    "social_links": {
        "items": [
            {"label": "LinkedIn", "url": "#"},
            {"label": "X", "url": "#"},
            {"label": "YouTube", "url": "#"},
            {"label": "GitHub", "url": "#"},
        ]
    },
}


async def get_content(db: AsyncSession, key: str) -> SiteContent | None:
    result = await db.execute(select(SiteContent).where(SiteContent.key == key))
    return result.scalar_one_or_none()


async def get_all_content(db: AsyncSession) -> list[SiteContent]:
    result = await db.execute(select(SiteContent))
    return list(result.scalars().all())


async def upsert_content(
    db: AsyncSession,
    key: str,
    data: dict[str, Any],
    updated_by: int | None = None,
) -> SiteContent:
    validated = validate_content(key, data)
    content = await get_content(db, key)
    if content:
        content.data = validated.model_dump()
        content.updated_by = updated_by
    else:
        content = SiteContent(key=key, data=validated.model_dump(), updated_by=updated_by)
        db.add(content)
    await db.commit()
    await db.refresh(content)
    return content


async def seed_defaults(
    db: AsyncSession,
    updated_by: int | None = None,
    overwrite: bool = False,
) -> None:
    for key, data in DEFAULT_CONTENT.items():
        existing = await get_content(db, key)
        if existing and not overwrite:
            continue
        await upsert_content(db, key, data, updated_by=updated_by)