"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu } from "lucide-react";
import type { ModelItem } from "@/lib/contentTypes";
import { models as defaultModels } from "./neoformData";

type ProductShowcaseProps = {
  items?: ModelItem[];
};

const toModelId = (model: ModelItem, index: number) => {
  if (model.id) {
    return model.id;
  }
  const slug = model.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || `model-${index + 1}`;
};

export default function ProductShowcase({ items }: ProductShowcaseProps) {
  const modelItems = useMemo(() => {
    const source = items && items.length > 0 ? items : defaultModels;
    return source.map((model, index) => ({
      ...model,
      id: model.id ?? toModelId(model, index),
      highlights: model.highlights ?? [],
      specs: model.specs ?? [],
    }));
  }, [items]);

  const [activeId, setActiveId] = useState(modelItems[0]?.id ?? "model-1");

  useEffect(() => {
    if (!modelItems.find((model) => model.id === activeId)) {
      setActiveId(modelItems[0]?.id ?? "model-1");
    }
  }, [activeId, modelItems]);

  const activeModel = modelItems.find((model) => model.id === activeId) ?? modelItems[0];

  if (!activeModel) {
    return null;
  }

  return (
    <section id="models" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Robot lineup</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Three models. One adaptive brain.
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              Choose the platform that matches your environment, from industrial throughput to
              frontier autonomy.
            </p>
          </div>
          <div
            role="tablist"
            className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-xs uppercase tracking-[0.2em]"
          >
            {modelItems.map((model) => {
              const isActive = model.id === activeId;
              return (
                <button
                  key={model.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`rounded-full px-4 py-2 transition ${
                    isActive
                      ? "bg-cyan-400/20 text-cyan-100"
                      : "text-slate-400 hover:text-white"
                  }`}
                  onClick={() => setActiveId(model.id)}
                >
                  {model.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          {/* Animated tab content for smooth transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModel.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200/80">
                  Model profile
                </div>
                <div>
                  <h3 className="font-display text-2xl text-white">{activeModel.name}</h3>
                  <p className="mt-2 text-lg text-slate-300">{activeModel.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeModel.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeModel.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                          {spec.label}
                        </p>
                        <p className="mt-2 text-sm text-white">{spec.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-6 rounded-[32px] bg-blue-500/10 blur-3xl" />
                <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 shadow-[0_35px_90px_rgba(15,23,42,0.6)] backdrop-blur-xl">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                    <span>System core</span>
                    <span className="text-cyan-200">{activeModel.name}</span>
                  </div>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/10">
                      <Cpu className="h-7 w-7 text-cyan-200" />
                    </div>
                    <div>
                      <p className="font-display text-2xl text-white">{activeModel.tagline}</p>
                      <p className="mt-2 text-sm text-slate-300">
                        Unified perception, dexterity, and safety orchestration.
                      </p>
                    </div>
                  </div>
                  <div className="mt-10 space-y-4 text-sm text-slate-300">
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span>Adaptive gait control</span>
                      <span className="text-cyan-200">Online</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span>Vision inference</span>
                      <span className="text-cyan-200">11 ms</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span>Safety envelope</span>
                      <span className="text-cyan-200">Active</span>
                    </div>
                  </div>
                  <div className="mt-10 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                    Fleet ready. Human override ready.
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
