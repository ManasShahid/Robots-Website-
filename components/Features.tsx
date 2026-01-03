"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Brain, Eye, Hand, Network, ShieldCheck, UserCheck } from "lucide-react";
import type { FeatureItem } from "@/lib/contentTypes";

const defaultFeatures: FeatureItem[] = [
  {
    title: "Perception stack",
    description:
      "Multi-modal vision fuses depth, thermal, and acoustic signals for robust scene awareness.",
    icon: "Eye",
  },
  {
    title: "Dexterity",
    description:
      "Fine motor control and adaptive grasping tuned for delicate, varied materials.",
    icon: "Hand",
  },
  {
    title: "Safety envelope",
    description:
      "Real-time force limits, proximity sensing, and certified safety behaviors.",
    icon: "ShieldCheck",
  },
  {
    title: "Fleet management",
    description:
      "Coordinate task queues, charge cycles, and health monitoring across sites.",
    icon: "Network",
  },
  {
    title: "On-device AI",
    description:
      "Low-latency inference with private data handling and edge-first autonomy.",
    icon: "Brain",
  },
  {
    title: "Human override",
    description:
      "Remote teleoperation and audit trails for every critical decision point.",
    icon: "UserCheck",
  },
];

const viewport = { once: true, amount: 0.3 };

const iconMap: Record<string, LucideIcon> = {
  Eye,
  Hand,
  ShieldCheck,
  Network,
  Brain,
  UserCheck,
};

type FeaturesProps = {
  items?: FeatureItem[];
};

export default function Features({ items }: FeaturesProps) {
  const featureItems = items && items.length > 0 ? items : defaultFeatures;
  return (
    <section id="platform" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewport}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Platform</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Full-stack humanoid intelligence.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            From perception to autonomy, every layer is designed for safe, high-throughput
            operations. NEOFORM ships as a complete platform, not a science project.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature, index) => {
            const Icon = iconMap[feature.icon] ?? Brain;
            return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={viewport}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.55)] backdrop-blur"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 transition group-hover:border-cyan-300">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-xl text-white">{feature.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
            </motion.div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
