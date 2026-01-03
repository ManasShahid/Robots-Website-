import { ArrowUpRight } from "lucide-react";
import { navLinks } from "./neoformData";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/10">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm uppercase tracking-[0.35em] text-cyan-200">
              Neoform
            </p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-slate-400">Robotics</p>
          </div>
        </a>
        <div className="hidden items-center gap-8 text-xs uppercase tracking-[0.3em] text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.2)] transition hover:border-cyan-300 hover:bg-cyan-400/20"
        >
          Book a Demo
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </nav>
  );
}