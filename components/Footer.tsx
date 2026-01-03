import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ContactContent, FooterContent, SocialLink } from "@/lib/contentTypes";
import { footerLinks, socialLinks as defaultSocialLinks } from "./neoformData";

const defaultFooter: FooterContent = {
  tagline: "Premium humanoid robotics engineered for reliability, safety, and real-world scale.",
  columns: footerLinks,
  copyright: "Copyright 2032 NEOFORM Robotics. All rights reserved.",
};

const defaultContact: ContactContent = {
  email: "sales@neoform.ai",
  phone: "+1-555-0142",
  address: "218 Meridian Loop, San Jose, CA",
};

type FooterProps = {
  footer?: FooterContent;
  social?: SocialLink[];
  contact?: ContactContent;
};

export default function Footer({ footer, social, contact }: FooterProps) {
  const footerData = footer ?? defaultFooter;
  const socialItems = social && social.length > 0 ? social : defaultSocialLinks;
  const contactData = contact ?? defaultContact;
  const hasContact = Boolean(
    contactData?.email || contactData?.phone || contactData?.address
  );
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.35em] text-cyan-200">
              Neoform
            </p>
            <p className="mt-4 max-w-sm text-sm text-slate-400">
              {footerData.tagline}
            </p>
            {hasContact ? (
              <div className="mt-6 space-y-2 text-xs text-slate-400">
                {contactData.email ? (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-cyan-200/70" />
                    <a
                      href={`mailto:${contactData.email}`}
                      className="transition hover:text-white"
                    >
                      {contactData.email}
                    </a>
                  </div>
                ) : null}
                {contactData.phone ? (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-cyan-200/70" />
                    <a
                      href={`tel:${contactData.phone}`}
                      className="transition hover:text-white"
                    >
                      {contactData.phone}
                    </a>
                  </div>
                ) : null}
                {contactData.address ? (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-200/70" />
                    <span>{contactData.address}</span>
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              {socialItems.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {footerData.columns.map((group) => (
              <div key={group.title}>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{group.title}</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.url} className="transition hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-200/70">
            <Mail className="h-4 w-4" />
            NEOFORM Signal
          </div>
          <p className="mt-3 text-sm text-slate-300">
            Monthly updates on deployments, safety research, and new SDK releases.
          </p>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
            />
            <button
              type="submit"
              className="rounded-full border border-cyan-400/40 bg-cyan-500/20 px-5 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/30"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="mt-8 text-xs text-slate-500">{footerData.copyright}</div>
      </div>
    </footer>
  );
}
