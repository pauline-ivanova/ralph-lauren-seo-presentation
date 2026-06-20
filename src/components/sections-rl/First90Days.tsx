"use client";

import { motion } from "framer-motion";
import { Search, Zap, Settings } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { bodyPrimary, cardHeading } from "@/lib/typography";

const cardClass =
  "rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm h-full";

export function First90Days() {
  return (
    <SlideFrame
      overline="First 90 Days"
      title="Prove the Model Fast"
      subtitle="Prove the model fast — then scale with guardrails."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cardClass}
        >
          <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">Month 1 · Days 1–30</p>
          <Search className="w-5 h-5 text-[#041E3A]/60 mb-3 transition-colors duration-300 group-hover:text-[#C5A059]" />
          <h3 className={`${cardHeading} mb-3`}>Audit & Align</h3>
          <ul className={`space-y-2.5 ${bodyPrimary} text-[#041E3A]/70`}>
            <li>Audit current facet indexation rules and identify &apos;thin content&apos; leaks.</li>
            <li>Meet with Merchandising & PIM teams to understand how inventory is tagged.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className={cardClass}
        >
          <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">Month 2 · Days 31–60</p>
          <Zap className="w-5 h-5 text-[#041E3A]/60 mb-3 transition-colors duration-300 group-hover:text-[#C5A059]" />
          <h3 className={`${cardHeading} mb-3`}>Execute Quick Wins</h3>
          <ul className={`space-y-2.5 ${bodyPrimary} text-[#041E3A]/70`}>
            <li>
              Pilot 1–2 trend-led facets (e.g. <code className="type-code-inline text-[#041E3A]/80">/r/crochet</code>) to prove the concept and show immediate ROI.
            </li>
            <li>Implement dynamic metadata templates for newly opened facets.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
          className={cardClass}
        >
          <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">Month 3 · Days 61–90</p>
          <Settings className="w-5 h-5 text-[#041E3A]/60 mb-3 transition-colors duration-300 group-hover:text-[#C5A059]" />
          <h3 className={`${cardHeading} mb-3`}>Automate & Scale</h3>
          <ul className={`space-y-2.5 ${bodyPrimary} text-[#041E3A]/70`}>
            <li>Pilot the Search + PIM inventory logic gate.</li>
            <li>Establish the 4-Phase Trend Runway for the upcoming Autumn/Winter season.</li>
          </ul>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
