export const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Models", href: "#models" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Developers", href: "#developer" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const trustedBy = [
  { name: "Axiom Dynamics", logo_url: null },
  { name: "Kairo Logistics", logo_url: null },
  { name: "Helix Automotive", logo_url: null },
  { name: "MedAxis Group", logo_url: null },
  { name: "Vertex Labs", logo_url: null },
];

export const models = [
  {
    id: "neo-1",
    name: "NEO-1",
    tagline: "Industrial reliability",
    description:
      "Designed for repeatable, high throughput tasks where uptime and precision are non-negotiable.",
    highlights: ["28 kg payload", "1.6 m reach", "8.5 hr hot-swap battery"],
    specs: [
      { label: "Payload", value: "28 kg" },
      { label: "Reach", value: "1.6 m" },
      { label: "Actuation", value: "Torque dense harmonic drives" },
      { label: "Vision", value: "360 deg stereo plus depth" },
      { label: "Compute", value: "72 TOPS on-device" },
      { label: "Ingress", value: "IP54 sealed" },
    ],
  },
  {
    id: "neo-2",
    name: "NEO-2",
    tagline: "Human collaborative",
    description:
      "Optimized for shared workspaces with adaptive grasping and safe proximity awareness.",
    highlights: ["32 kg payload", "1.8 m reach", "11 hr hot-swap battery"],
    specs: [
      { label: "Payload", value: "32 kg" },
      { label: "Reach", value: "1.8 m" },
      { label: "Hands", value: "24 dof tactile dexterity" },
      { label: "Vision", value: "LiDAR plus stereo fusion" },
      { label: "Compute", value: "94 TOPS on-device" },
      { label: "Safety", value: "Dynamic speed and separation" },
    ],
  },
  {
    id: "neo-x",
    name: "NEO-X",
    tagline: "Frontier autonomy",
    description:
      "Research grade platform for advanced autonomy, multi-agent collaboration, and lab automation.",
    highlights: ["40 kg payload", "2.0 m reach", "14 hr smart battery"],
    specs: [
      { label: "Payload", value: "40 kg" },
      { label: "Reach", value: "2.0 m" },
      { label: "Compute", value: "128 TOPS on-device" },
      { label: "Sensing", value: "Thermal, acoustic, depth, IMU" },
      { label: "Networking", value: "Private 5G mesh ready" },
      { label: "Override", value: "Human in the loop protocols" },
    ],
  },
];

export const metrics = [
  { label: "Fleet uptime", value: "99.98%", note: "24/7 monitored operations" },
  { label: "Active deployments", value: "1,200+", note: "Across 18 regions" },
  { label: "Safety incidents", value: "0.002", note: "per 10k hours" },
  { label: "Energy efficiency", value: "38%", note: "lower draw vs legacy automation" },
];

export const testimonials = [
  {
    quote:
      "NEOFORM cut our line changeover time by 42 percent while meeting every safety audit.",
    name: "Dr. Leila Morgan",
    role: "VP Robotics",
    company: "Orion Automotive",
    avatar_url: null,
  },
  {
    quote:
      "The on-device AI stack keeps latency low enough for delicate handling in our pharma labs.",
    name: "Rafael Chen",
    role: "Head of Automation",
    company: "Helix Bioworks",
    avatar_url: null,
  },
  {
    quote:
      "Fleet orchestration replaced three siloed vendors with one cohesive humanoid platform.",
    name: "Avery Singh",
    role: "Director of Operations",
    company: "Kairo Logistics",
    avatar_url: null,
  },
];

export const pricingTiers = [
  {
    name: "Pilot",
    price: "$48k",
    cadence: "per robot/year",
    description: "Validate workflows with a dedicated launch team and safety mapping.",
    features: ["2 robots included", "On-site commissioning", "Safety baseline", "API access"],
    cta: "Start Pilot",
    highlighted: false,
  },
  {
    name: "Scale",
    price: "$120k",
    cadence: "per robot/year",
    description: "Expand across facilities with fleet orchestration and predictive maintenance.",
    features: [
      "Up to 20 robots",
      "24/7 fleet ops",
      "Custom task library",
      "SLA-backed uptime",
    ],
    cta: "Scale with NEOFORM",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "tailored",
    description: "Global deployments with compliance support and co-development.",
    features: [
      "Unlimited robots",
      "Dedicated compliance lead",
      "Custom hardware SKUs",
      "Joint R&D",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const faqs = [
  {
    question: "How quickly can NEOFORM deploy?",
    answer:
      "Most pilots go live in four to six weeks including safety mapping, staff training, and integration.",
  },
  {
    question: "Do you support human override controls?",
    answer:
      "Yes. Every model includes multi-modal override, remote teleoperation, and audit trails.",
  },
  {
    question: "What infrastructure is required?",
    answer:
      "NEOFORM runs on standard industrial power with optional 5G or private LTE connectivity.",
  },
  {
    question: "How is data handled?",
    answer:
      "Perception runs on-device. Only telemetry and alerts are streamed to the fleet console.",
  },
  {
    question: "Can I integrate with existing WMS or MES systems?",
    answer:
      "Yes. We provide secure APIs, webhooks, and pre-built adapters for common systems.",
  },
];

export const safetyStandards = [
  { title: "ISO 13482", detail: "Personal care robot safety baseline" },
  { title: "IEC 61508", detail: "Functional safety for electronic systems" },
  { title: "UL 3300", detail: "Service robotics certification program" },
];

export const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Platform", url: "#platform" },
      { label: "Models", url: "#models" },
      { label: "Use Cases", url: "#use-cases" },
      { label: "Developers", url: "#developer" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", url: "#" },
      { label: "Careers", url: "#" },
      { label: "Press", url: "#" },
      { label: "Security", url: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", url: "#" },
      { label: "Safety", url: "#safety" },
      { label: "Case Studies", url: "#" },
      { label: "Contact", url: "#contact" },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", url: "#" },
  { label: "X", url: "#" },
  { label: "YouTube", url: "#" },
  { label: "GitHub", url: "#" },
];
