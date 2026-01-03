"use client";

import { motion } from "framer-motion";
import type { MetricItem } from "@/lib/contentTypes";
import { metrics as defaultMetrics } from "./neoformData";

const viewport = { once: true, amount: 0.3 };

type MetricsProps = {
  items?: MetricItem[];
};

export default function Metrics({ items }: MetricsProps) {
  const metricItems = items && items.length > 0 ? items : defaultMetrics;
  return (
    <section id="metrics" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewport}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Metrics</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Operational performance at scale.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Real-time telemetry drives uptime, energy efficiency, and safe deployment metrics across
            every fleet.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metricItems.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={viewport}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <p className="font-display text-3xl text-white">{metric.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                {metric.label}
              </p>
              <p className="mt-3 text-xs text-slate-400">{metric.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
