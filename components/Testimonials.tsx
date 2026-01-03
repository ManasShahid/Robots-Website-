"use client";

import { motion } from "framer-motion";
import type { TestimonialItem } from "@/lib/contentTypes";
import { testimonials as defaultTestimonials } from "./neoformData";

const viewport = { once: true, amount: 0.3 };

type TestimonialsProps = {
  items?: TestimonialItem[];
};

const initialsFromName = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export default function Testimonials({ items }: TestimonialsProps) {
  const testimonialItems = items && items.length > 0 ? items : defaultTestimonials;
  return (
    <section id="testimonials" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewport}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Testimonials</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Trusted by operators in the field.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Real-world deployments demand reliability, safety, and measurable outcomes.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonialItems.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={viewport}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <blockquote className="text-sm text-slate-200">"{testimonial.quote}"</blockquote>
              <div className="mt-6 flex items-center gap-3">
                {testimonial.avatar_url ? (
                  <img
                    src={testimonial.avatar_url}
                    alt={testimonial.name}
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-slate-200">
                    {initialsFromName(testimonial.name)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {testimonial.role} - {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
