"use client";

import { motion } from "framer-motion";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { appendixSources } from "@/lib/data-sources";

export function DataSourcesAppendix() {
  return (
    <SlideFrame
      overline="Appendix"
      title="Data Sources"
      subtitle="Publicly available signals used across opportunity analysis (UK market, Jun 2026)."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {appendixSources.map((group, i) => (
          <motion.div
            key={group.topic}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rl-plaque rl-plaque--light group p-5 border border-[#041E3A]/10 bg-white/60 rounded-2xl space-y-2"
          >
            <h3 className="type-overline text-[#C5A059] tracking-widest">{group.topic}</h3>
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item} className="type-small text-[#041E3A]/60 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
