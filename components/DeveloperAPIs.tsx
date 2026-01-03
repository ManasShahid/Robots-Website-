import { Cloud, Code2, Database, Plug, Terminal } from "lucide-react";
import type { DeveloperContent } from "@/lib/contentTypes";

const defaultDeveloper: DeveloperContent = {
  headline: "Orchestrate fleets with clean APIs.",
  subheadline:
    "Integrate NEOFORM into your existing stack with secure SDKs, webhooks, and telemetry streams built for reliability.",
  code_sample: `import { Neoform } from "@neoform/sdk";

const client = new Neoform({ token: process.env.NEOFORM_KEY });

const task = await client.fleet.deploy({
  model: "NEO-2",
  zone: "Warehouse-7",
  workflow: "pallet-inbound",
});

const telemetry = await client.fleet.stream("NEO-2");`,
  tags: ["TypeScript SDK", "Python SDK", "ROS 2 bridge"],
  cards: [
    {
      title: "Realtime telemetry",
      description: "Stream fleet health and task analytics with sub-second latency.",
    },
    {
      title: "Edge-first data",
      description: "Keep sensitive data on-device while syncing only what you need.",
    },
    {
      title: "Secure integrations",
      description: "OAuth, audit trails, and SOC-ready access controls baked in.",
    },
  ],
};

const cardIcons = [Cloud, Database, Plug];

type DeveloperAPIsProps = {
  content?: DeveloperContent;
};

export default function DeveloperAPIs({ content }: DeveloperAPIsProps) {
  const developer = content ?? defaultDeveloper;
  const tags = developer.tags?.length ? developer.tags : defaultDeveloper.tags;
  const cards = developer.cards?.length ? developer.cards : defaultDeveloper.cards;
  const codeSample = developer.code_sample || defaultDeveloper.code_sample;
  return (
    <section id="developer" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200/80">
              <Code2 className="h-4 w-4" />
              Developer APIs
            </div>
            <h2 className="mt-6 font-display text-3xl sm:text-4xl">
              {developer.headline}
            </h2>
            <p className="mt-4 text-slate-300">
              {developer.subheadline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>neoform.ts</span>
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4" />
                Live
              </div>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 p-4 font-mono text-[13px] leading-relaxed text-cyan-100/90">
              {codeSample}
            </pre>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = cardIcons[index % cardIcons.length];
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center gap-2 text-sm text-cyan-200">
                  <Icon className="h-4 w-4" />
                  {card.title}
                </div>
                <p className="mt-3 text-sm text-slate-300">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
