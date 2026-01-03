"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import type { HeroContent, TrustedByItem } from "@/lib/contentTypes";
import { trustedBy as defaultTrustedBy } from "./neoformData";

type HeroProps = {
  hero?: HeroContent;
  trustedBy?: TrustedByItem[];
};

const heroFade = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1], // ✅ TS-safe easing
    },
  },
} as const;

export default function Hero({ hero, trustedBy }: HeroProps) {
  const heroData: HeroContent = hero ?? {
    badge_text: "Autonomous humanoids for real work",
    headline: "Humanoid robotics that deliver precision, safety, and scale.",
    subheadline:
      "NEOFORM Robotics deploys intelligent humanoids that integrate into existing operations in weeks, not years. On-device AI, adaptive dexterity, and fleet orchestration included.",
    primary_cta_label: "Book Demo",
    primary_cta_url: "#contact",
    secondary_cta_label: "Watch Video",
    secondary_cta_url: "#models",
    image_url: null,
  };

  const trustedItems = trustedBy && trustedBy.length > 0 ? trustedBy : defaultTrustedBy;
  const [headlineLead, headlineAccent] = heroData.headline.split("|").map((part) => part.trim());
  return (
    <section id="hero" className="relative scroll-mt-24 pb-20 pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT CONTENT */}
          <motion.div initial="hidden" animate="show" variants={heroFade}>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200/80">
              {heroData.badge_text}
            </p>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl">
              {headlineAccent ? (
                <>
                  {headlineLead}
                  <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                    {headlineAccent}
                  </span>
                </>
              ) : (
                <span className="block bg-gradient-to-r from-cyan-100 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  {headlineLead}
                </span>
              )}
            </h1>

            <p className="mt-6 text-lg text-slate-300">
              {heroData.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroData.primary_cta_url}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-500/20 px-6 py-3 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition hover:bg-cyan-400/30"
              >
                {heroData.primary_cta_label}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={heroData.secondary_cta_url}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
              >
                <Play className="h-4 w-4" />
                {heroData.secondary_cta_label}
              </a>
            </div>
          </motion.div>

          {/* RIGHT MOCK */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1], // ✅ TS-safe easing
            }}
          >
            <div className="relative mx-auto max-w-lg">
              <div className="absolute -inset-8 rounded-[36px] bg-cyan-500/10 blur-3xl" />

              <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 shadow-[0_30px_80px_rgba(15,23,42,0.6)] backdrop-blur-xl">
                {heroData.image_url ? (
                  <img
                    src={heroData.image_url}
                    alt="NEOFORM humanoid"
                    className="pointer-events-none absolute inset-0 h-full w-full rounded-[32px] object-cover opacity-20"
                    loading="lazy"
                  />
                ) : null}
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                  <span>Neoform Core</span>
                  <span>v3.2</span>
                </div>

                <div className="mt-10 space-y-6">
                  <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                  <div className="h-2 w-1/2 rounded-full bg-gradient-to-r from-cyan-400/70 to-blue-500/50" />
                  <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-cyan-400/40 to-blue-500/30" />
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 text-xs text-slate-300">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                      Latency
                    </p>
                    <p className="mt-2 text-lg text-white">12 ms</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                      Balance
                    </p>
                    <p className="mt-2 text-lg text-white">99.6%</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-cyan-400/30 bg-slate-900/70 p-4 text-xs text-cyan-100/80 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span>Adaptive balance control</span>
                  <span className="font-semibold text-cyan-100">Online</span>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
                  <div className="h-1.5 w-2/3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* TRUSTED BY */}
        <div className="mt-16 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>Trusted by</span>
          <div className="flex flex-wrap gap-3">
            {trustedItems.map((logo) => (
              <span
                key={logo.name}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-[10px] text-slate-300"
              >
                {logo.logo_url ? (
                  <img
                    src={logo.logo_url}
                    alt={logo.name}
                    className="h-4 max-w-[90px] object-contain"
                    loading="lazy"
                  />
                ) : (
                  logo.name
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
