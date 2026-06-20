"use client";

import { motion } from "framer-motion";
import {
  Search,
  Database,
  ArrowRight,
  AlertOctagon,
  CheckCircle2,
  Cpu,
  ArrowDown,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import {
  bodyMuted,
  bodyPrimary,
  bodySecondary,
  cardHeading,
  overlineMuted,
  overlineSoft,
} from "@/lib/typography";

const cardClass =
  "rl-plaque rl-plaque--solid group p-4 md:p-5 border border-[#041E3A]/10 bg-white rounded-xl shadow-sm";

const inputClass =
  "rounded-lg border border-[#041E3A]/8 bg-[#041E3A]/[0.02] p-3 flex items-start gap-2.5";

export function AutomationEngine() {
  return (
    <SlideFrame
      overline="Automation Engine"
      title="Search + Inventory Sync"
      subtitle="Automate trend page creation — only when inventory can support the demand."
      className="space-y-5 md:space-y-6"
      headerClassName="space-y-2 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.15fr] gap-4 md:gap-5 items-stretch">
        <div className="space-y-3">
          <p className={overlineMuted}>Without sync</p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cardClass}
          >
            <AlertOctagon className="w-4 h-4 text-[#C5A059] mb-2.5" />
            <p className={overlineMuted}>The Risk</p>
            <p className={`${bodyPrimary} leading-relaxed`}>
              Volume-only scripts produce thin content — 1–2 out-of-stock items and Soft 404s for Google.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className={cardClass}
          >
            <Cpu className="w-4 h-4 text-[#C5A059] mb-2.5" />
            <p className={overlineMuted}>AI Tagging</p>
            <p className={`${bodyPrimary} leading-relaxed mb-2`}>
              Map SEO intent to PIM attributes — trends don&apos;t match product taxonomy out of the box.
            </p>
            <code className="type-code-inline text-[#041E3A]/55">
              &apos;Grandpacore&apos; → Cardigans + Corduroy
            </code>
          </motion.div>
        </div>

        <div className="hidden lg:flex items-center justify-center px-1">
          <ArrowRight className="w-5 h-5 text-[#C5A059]/70" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className={`${cardClass} border-[#C5A059]/25 flex flex-col`}
        >
          <p className={overlineMuted}>With sync</p>
          <p className={`${cardHeading} mb-3`}>The System</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
            <div className={inputClass}>
              <Search className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className={overlineSoft}>Input A</p>
                <p className={bodyPrimary}>Search demand triggers an alert.</p>
                <p className={`${bodySecondary} mt-1`}>Semrush · Trends · zero-result searches</p>
              </div>
            </div>
            <div className={inputClass}>
              <Database className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className={overlineSoft}>Input B</p>
                <p className={bodyPrimary}>System queries PIM for in-stock SKUs.</p>
                <p className={`${bodySecondary} mt-1`}>Uses AI-tagged attributes</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 py-1.5">
            <Plus className="w-3.5 h-3.5 text-[#C5A059]/60" />
            <ArrowDown className="w-4 h-4 text-[#C5A059]" />
          </div>

          <div className="rl-plaque rl-plaque--highlight p-4 border border-[#041E3A]/20 bg-[#041E3A]/[0.02] rounded-lg space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className={`${overlineSoft} text-[#C5A059] mb-1.5`}>Logic Gate</p>
                <p className="font-mono type-code-inline text-[#041E3A]/75 leading-relaxed">
                  IF volume &gt; X AND in-stock SKUs &gt; 12 → trigger facet approval
                </p>
                <p className={`${bodySecondary} mt-1.5`}>
                  X = category-specific volume threshold
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 pl-7">
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <p className={`${bodyMuted} leading-snug`}>
                SEO review → live facet
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 mt-3 pt-3 border-t border-[#041E3A]/8">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
            <p className={bodyMuted}>
              Feeds into Controlled Indexation — passes 4-gate approval before index.
            </p>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
