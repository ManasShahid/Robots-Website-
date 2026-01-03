import { BadgeCheck } from "lucide-react";
import type { SafetyItem } from "@/lib/contentTypes";
import { safetyStandards as defaultSafetyStandards } from "./neoformData";

type SafetyComplianceProps = {
  items?: SafetyItem[];
};

export default function SafetyCompliance({ items }: SafetyComplianceProps) {
  const safetyItems = items && items.length > 0 ? items : defaultSafetyStandards;
  return (
    <section id="safety" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Safety and compliance
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Certified to operate alongside people.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200/80">
            <BadgeCheck className="h-4 w-4" />
            Standards aligned
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {safetyItems.map((standard) => (
            <div
              key={standard.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <p className="font-display text-2xl text-white">{standard.title}</p>
              <p className="mt-3 text-sm text-slate-300">{standard.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
