"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { PricingTier } from "@/lib/contentTypes";
import { pricingTiers as defaultPricingTiers } from "./neoformData";

const viewport = { once: true, amount: 0.3 };

type PricingProps = {
  tiers?: PricingTier[];
};

export default function Pricing({ tiers }: PricingProps) {
  const pricingTiers = tiers && tiers.length > 0 ? tiers : defaultPricingTiers;
  return (
    <section id="pricing" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewport}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Pricing</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Plans for pilots to global fleets.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Flexible engagement models built around your deployment timeline and compliance needs.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => {
            const cardStyle = tier.highlighted
              ? "border-cyan-400/60 bg-cyan-500/10 shadow-[0_30px_80px_rgba(34,211,238,0.2)]"
              : "border-white/10 bg-white/5";
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={viewport}
                className={`rounded-3xl border p-6 backdrop-blur ${cardStyle}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-white">{tier.name}</h3>
                  {tier.highlighted ? (
                    <span className="rounded-full border border-cyan-400/40 bg-cyan-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-100">
                      Most popular
                    </span>
                  ) : null}
                </div>
                <div className="mt-6">
                  <p className="font-display text-4xl text-white">{tier.price}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                    {tier.cadence}
                  </p>
                </div>
                <p className="mt-4 text-sm text-slate-300">{tier.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-cyan-200" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    tier.highlighted
                      ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-100 hover:bg-cyan-400/30"
                      : "border-white/15 bg-white/5 text-slate-200 hover:border-white/30"
                  }`}
                >
                  {tier.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-300">
            Need enterprise security reviews, custom compliance, or global SLAs?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20"
          >
            Contact Sales
          </a>
        </div>
      </div>
    </section>
  );
}
