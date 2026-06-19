"use client";

import { motion } from "framer-motion";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { slideSources } from "@/lib/data-sources";

const FACTORS = [
  { name: "Demand", detail: "Search Volume & Growth", weight: "30%" },
  { name: "Brand Fit", detail: "Authenticity & Margin", weight: "30%" },
  { name: "Inventory Readiness", detail: "In-stock SKUs", weight: "25%" },
  { name: "Technical Effort", detail: "Facet vs. Hub", weight: "15%" },
];

const SCORES = [
  { name: "Crochet", priority: "High Priority", note: "Ready inventory, lowest effort (facet)." },
  { name: "Resort Wear", priority: "High Priority", note: "Strong demand, medium effort (IA migration)." },
  { name: "Tenniscore", priority: "Medium Priority", note: "Highest brand fit, medium effort (hub build)." },
];

type PrioritisationFrameworkProps = { part: "factors" | "scoring" };

export function PrioritisationFramework({ part }: PrioritisationFrameworkProps) {
  if (part === "factors") {
    return (
      <SlideFrame
        overline="Prioritisation"
        title="How do we choose what to build?"
        subtitle="All three pass the framework. Crochet leads on speed-to-value."
      >
        <div className="space-y-3 max-w-2xl">
          {FACTORS.map((factor, i) => (
            <motion.div
              key={factor.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rl-row flex items-center justify-between py-4 border-b border-[#041E3A]/10"
            >
              <div>
                <p className="type-card-title font-serif text-[#041E3A]">{factor.name}</p>
                <p className="type-small text-[#041E3A]/50">{factor.detail}</p>
              </div>
              <p className="type-stat font-serif text-[#C5A059] font-light">{factor.weight}</p>
            </motion.div>
          ))}
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Prioritisation"
      title="Scoring (Illustrative Model)"
      subtitle="Weighted framework — not gut feeling."
      sources={slideSources.prioritisation.scoring}
    >
      <div className="space-y-8 max-w-2xl">
        {SCORES.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rl-plaque rl-plaque--light group p-5 border border-[#041E3A]/10 bg-white/60 rounded-2xl"
          >
            <span className="type-overline text-[#C5A059] tracking-widest">{item.priority}</span>
            <div className="mt-3">
              <h3 className="type-card-title font-serif text-[#041E3A] mb-1">{item.name}</h3>
              <p className="type-body text-[#041E3A]/70">{item.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
