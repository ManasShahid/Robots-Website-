"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { FlaskConical, HeartPulse, Package, Settings, Shield, ShoppingBag } from "lucide-react";
import type { UseCaseItem } from "@/lib/contentTypes";

const defaultUseCases: UseCaseItem[] = [
  {
    title: "Manufacturing",
    description: "Precision assembly, inspection, and line changeovers with zero downtime.",
    icon: "Settings",
  },
  {
    title: "Warehousing",
    description: "Inbound sorting, pallet handling, and inventory checks at all hours.",
    icon: "Package",
  },
  {
    title: "Healthcare assistance",
    description: "Safe material transport, room prep, and staff support without disruption.",
    icon: "HeartPulse",
  },
  {
    title: "Retail ops",
    description: "Backroom replenishment, shelf scans, and customer support workflows.",
    icon: "ShoppingBag",
  },
  {
    title: "Security patrol",
    description: "Autonomous patrols with anomaly detection and human handoff.",
    icon: "Shield",
  },
  {
    title: "Lab automation",
    description: "Sample handling, sterile setup, and repetitive lab tasks at scale.",
    icon: "FlaskConical",
  },
];

const iconMap: Record<string, LucideIcon> = {
  Settings,
  Package,
  HeartPulse,
  ShoppingBag,
  Shield,
  FlaskConical,
};

const viewport = { once: true, amount: 0.3 };

type UseCasesProps = {
  items?: UseCaseItem[];
};

export default function UseCases({ items }: UseCasesProps) {
  const useCaseItems = items && items.length > 0 ? items : defaultUseCases;
  return (
    <section id="use-cases" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewport}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Use cases</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Built for real-world operations.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            NEOFORM adapts to high-variance environments while keeping safety and productivity in
            lockstep.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCaseItems.map((useCase, index) => {
            const Icon = iconMap[useCase.icon] ?? Settings;
            return (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={viewport}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl text-white">{useCase.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{useCase.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
