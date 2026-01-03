import { ArrowRight } from "lucide-react";
import type { CtaContent } from "@/lib/contentTypes";

const defaultCta: CtaContent = {
  headline: "Book a live demo with our robotics team.",
  subheadline:
    "See a NEOFORM fleet coordinate in real time, validate safety protocols, and map your first workflow.",
  primary_label: "Book Demo",
  primary_url: "#contact",
  secondary_label: "Explore APIs",
  secondary_url: "#developer",
};

type CTAProps = {
  content?: CtaContent;
};

export default function CTA({ content }: CTAProps) {
  const cta = content ?? defaultCta;
  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-cyan-400/30 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-transparent p-10 shadow-[0_30px_90px_rgba(34,211,238,0.18)]">
          <div className="absolute -right-24 top-0 h-48 w-48 rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Ready to deploy</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              {cta.headline}
            </h2>
            <p className="mt-4 max-w-2xl text-slate-200/80">
              {cta.subheadline}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={cta.primary_url}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-500/30 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/40"
              >
                {cta.primary_label}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={cta.secondary_url}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30"
              >
                {cta.secondary_label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
