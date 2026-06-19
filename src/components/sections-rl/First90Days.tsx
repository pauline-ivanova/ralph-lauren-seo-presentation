"use client";

import { motion } from "framer-motion";
import { Search, Zap, Settings } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

type First90DaysProps = { part: "start" | "scale" };

export function First90Days({ part }: First90DaysProps) {
  if (part === "start") {
    return (
      <SlideFrame
        overline="First 90 Days"
        title="Prove the Model Fast"
        subtitle="Prove the model fast — then scale with guardrails."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm">
            <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">Month 1 · Days 1–30</p>
            <Search className="w-5 h-5 text-[#041E3A]/60 mb-3 transition-colors duration-300 group-hover:text-[#C5A059]" />
            <h3 className="type-card-title font-serif text-[#041E3A] mb-4">Audit & Align</h3>
            <ul className="space-y-3 type-body text-[#041E3A]/70">
              <li>Audit current facet indexation rules and identify &apos;thin content&apos; leaks.</li>
              <li>Meet with Merchandising & PIM teams to understand how inventory is tagged.</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm"
          >
            <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">Month 2 · Days 31–60</p>
            <Zap className="w-5 h-5 text-[#041E3A]/60 mb-3 transition-colors duration-300 group-hover:text-[#C5A059]" />
            <h3 className="type-card-title font-serif text-[#041E3A] mb-4">Execute Quick Wins</h3>
            <ul className="space-y-3 type-body text-[#041E3A]/70">
              <li>Pilot 1–2 trend-led facets (e.g. <code className="type-code-inline text-[#041E3A]/80">/r/crochet</code>) to prove the concept and show immediate ROI.</li>
              <li>Implement dynamic metadata templates for newly opened facets.</li>
            </ul>
          </motion.div>
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="First 90 Days"
      title="Automate & Scale"
      subtitle="Month 3: pilot the logic gate and set up the Autumn/Winter runway."
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rl-plaque rl-plaque--solid group max-w-xl p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm space-y-6"
      >
        <p className="type-overline text-[#C5A059] tracking-widest uppercase">Month 3 · Days 61–90</p>
        <Settings className="w-5 h-5 text-[#041E3A]/60 transition-colors duration-300 group-hover:text-[#C5A059]" />
        <ul className="space-y-4 type-body text-[#041E3A]/75">
          <li>Pilot the Search + PIM inventory logic gate.</li>
          <li>Establish the 4-Phase Trend Runway for the upcoming Autumn/Winter season.</li>
        </ul>
      </motion.div>
    </SlideFrame>
  );
}
