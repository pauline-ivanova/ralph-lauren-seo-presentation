"use client";

import { motion } from "framer-motion";
import { Search, Database, ArrowRight, AlertOctagon, CheckCircle2, Cpu } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

type AutomationEngineProps = { part: "problem" | "solution" };

export function AutomationEngine({ part }: AutomationEngineProps) {
  if (part === "problem") {
    return (
      <SlideFrame
        overline="Automation Engine"
        title="The Problem with Volume-Only Scripts"
        subtitle="Automate trend page creation — only when inventory can support the demand."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm">
            <AlertOctagon className="w-5 h-5 text-[#C5A059] mb-4 transition-transform duration-300 group-hover:scale-110" />
            <p className="type-body text-[#041E3A]/75 leading-relaxed">
              Scripts that create pages from search volume alone produce thin content (1–2 out-of-stock items).
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm"
          >
            <Cpu className="w-5 h-5 text-[#C5A059] mb-4 transition-transform duration-300 group-hover:scale-110" />
            <h3 className="type-card-title font-serif text-[#041E3A] mb-2">AI Tagging</h3>
            <p className="type-body text-[#041E3A]/75 mb-3">
              Map SEO intent to PIM attributes automatically.
            </p>
            <code className="type-code-inline text-[#041E3A]/60">
              &apos;Grandpacore&apos; → Cardigans + Corduroy
            </code>
          </motion.div>
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Automation Engine"
      title="Search + Inventory Sync"
      subtitle="Only trigger facet creation when demand and stock align."
    >
      <div className="max-w-xl mx-auto space-y-5">
        {[
          { icon: Search, label: "Input A", text: "Search demand triggers an alert." },
          { icon: Database, label: "Input B", text: "System queries PIM (Product Information Management)." },
        ].map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rl-row flex items-center gap-4 py-4 border-b border-[#041E3A]/10"
          >
            <step.icon className="w-5 h-5 text-[#C5A059] shrink-0" />
            <div>
              <p className="type-overline text-[#041E3A]/40 tracking-widest uppercase">{step.label}</p>
              <p className="type-body text-[#041E3A]/75">{step.text}</p>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="pt-4"
        >
          <div className="flex justify-center mb-4">
            <ArrowRight className="w-4 h-4 text-[#C5A059] rotate-90" />
          </div>
          <div className="rl-plaque rl-plaque--highlight flex items-start gap-3 p-5 border border-[#041E3A]/20 bg-white rounded-2xl">
            <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-2">Logic Gate</p>
              <p className="font-mono type-code-inline text-[#041E3A]/75 leading-relaxed">
                IF volume &gt; X AND SKUs &gt; 12 → trigger facet approval
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
