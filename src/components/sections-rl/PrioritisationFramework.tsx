"use client";

import { motion } from "framer-motion";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { slideSources } from "@/lib/data-sources";
import { bodyMuted, cardHeading } from "@/lib/typography";

const FACTORS = [
  { name: "Demand", detail: "Search Volume & Growth", weight: 30 },
  { name: "Brand Fit", detail: "Authenticity & Margin", weight: 30 },
  { name: "Inventory Readiness", detail: "In-stock SKUs", weight: 25 },
  { name: "Technical Effort", detail: "Facet vs. Hub", weight: 15 },
] as const;

const SCORES = [
  { name: "Crochet", priority: "High Priority", note: "Ready inventory, lowest effort (facet)." },
  { name: "Resort Wear", priority: "High Priority", note: "Strong demand, medium effort (IA migration)." },
  { name: "Tenniscore", priority: "Medium Priority", note: "Highest brand fit, medium effort (hub build)." },
] as const;

export function PrioritisationFramework() {
  return (
    <SlideFrame
      overline="Prioritisation"
      title="How do we choose what to build?"
      subtitle="Weighted framework — not gut feeling. All three pass; Crochet leads on speed-to-value."
      sources={slideSources.prioritisation.scoring}
      className="space-y-3 md:space-y-4"
      headerClassName="space-y-1 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full min-w-0 items-stretch">
        <div className="rl-plaque rl-plaque--light border border-[#041E3A]/10 bg-white/60 rounded-xl overflow-hidden min-w-0 flex flex-col">
          <div className="px-4 py-1.5 border-b border-[#041E3A]/8 bg-[#041E3A]/[0.02]">
            <p className="type-overline text-[#041E3A]/40 tracking-widest uppercase">Framework</p>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_3rem] gap-x-3 px-4 py-1 border-b border-[#041E3A]/8 bg-[#041E3A]/[0.02]">
            <p className="type-overline text-[#041E3A]/35 tracking-widest uppercase">Factor</p>
            <p className="type-overline text-[#041E3A]/35 tracking-widest uppercase text-right">Weight</p>
          </div>

          {FACTORS.map((factor, i) => (
            <motion.div
              key={factor.name}
              initial={{ opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-[minmax(0,1fr)_3rem] gap-x-3 items-center px-4 py-1.5 border-b border-[#041E3A]/8 last:border-b-0"
            >
              <div className="min-w-0">
                <p className={cardHeading}>{factor.name}</p>
                <p className={bodyMuted}>{factor.detail}</p>
              </div>
              <p className="font-serif text-[#C5A059] font-light type-card-heading text-right leading-none tabular-nums">
                {factor.weight}%
              </p>
            </motion.div>
          ))}
        </div>

        <div className="rl-plaque rl-plaque--light border border-[#041E3A]/10 bg-white/60 rounded-xl overflow-hidden min-w-0 flex flex-col">
          <div className="px-4 py-1.5 border-b border-[#041E3A]/8 bg-[#041E3A]/[0.02]">
            <p className="type-overline text-[#041E3A]/40 tracking-widest uppercase">
              Applied scoring (illustrative)
            </p>
          </div>
          <div className="flex-1 flex flex-col divide-y divide-[#041E3A]/8 min-h-0">
            {SCORES.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="flex-1 flex flex-col justify-center px-4 py-3 min-w-0"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className={cardHeading}>{item.name}</h3>
                  <span className="type-overline text-[#C5A059] tracking-widest uppercase shrink-0">
                    {item.priority}
                  </span>
                </div>
                <p className="type-small text-[#041E3A]/60 mt-1 leading-snug">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
