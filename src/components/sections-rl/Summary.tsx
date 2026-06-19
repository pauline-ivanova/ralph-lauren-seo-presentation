"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

const POINTS = [
  {
    title: "Proactive, not Reactive",
    text: "Anticipate demand using visual signals and merchandising syncs.",
  },
  {
    title: "/r/crochet",
    text: "Low-effort facet, ready inventory.",
  },
  {
    title: "/explore/tennis-club/",
    text: "Brand-led hub, scattered SKUs.",
  },
  {
    title: "Resort Wear",
    text: "Elevate out of /gifts/ to match premium intent.",
  },
  {
    title: "Safe Scalability",
    text: "Strict inventory thresholds prevent facet bloat.",
  },
  {
    title: "Business-Focused KPIs",
    text: "Share of Voice and Incremental Revenue — not traffic alone.",
  },
];

export function Summary() {
  return (
    <SlideFrame overline="Summary" title="Summary & Next Steps">
      <ul className="space-y-6 max-w-2xl mb-12">
        {POINTS.map((point, i) => (
          <motion.li
            key={point.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rl-row flex gap-4 items-start p-2 -mx-2 rounded-xl"
          >
            <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
            <div>
              <p className="type-card-title font-serif text-[#041E3A]">{point.title}</p>
              <p className="type-small text-[#041E3A]/60 mt-0.5">{point.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="type-overline text-[#041E3A]/40 tracking-[0.25em] uppercase"
      >
        Thank You / Q & A
      </motion.p>
    </SlideFrame>
  );
}
