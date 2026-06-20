"use client";

import { motion } from "framer-motion";
import { ArrowRight, Eye, TrendingUp, Zap } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { bodyPrimary, cardHeading } from "@/lib/typography";
import { cn } from "@/lib/utils";

const STRATEGY_STEPS = [
  {
    step: "01",
    icon: Eye,
    phase: "Spot early signals",
    title: "Identify Early",
    text: "Visual platforms, fashion forecasting, and merchandising & buying teams.",
  },
  {
    step: "02",
    icon: TrendingUp,
    phase: "Build authority",
    title: "Validate",
    text: "Cross-reference search volume with PIM inventory before committing.",
  },
  {
    step: "03",
    icon: Zap,
    phase: "Capture the peak",
    title: "Execute Proactively",
    text: "Deploy scalable facets and hubs before the mass-market search spike.",
  },
] as const;

export function TheVision() {
  return (
    <SlideFrame
      overline="The Vision"
      title="From Reactive to Predictive SEO"
      subtitle="Build page authority before the peak — not during it."
      className="space-y-4 md:space-y-5"
      headerClassName="max-w-4xl"
      subtitleClassName="text-[#041E3A]/80 font-normal"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-[#041E3A]/10 bg-white/50 overflow-hidden shadow-sm shadow-[#041E3A]/5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <div className="rl-plaque rl-plaque--muted rl-plaque--static group p-4 lg:p-5 bg-[#041E3A]/[0.03] border-b lg:border-b-0 lg:border-r border-[#041E3A]/8">
            <p className="type-label text-[#041E3A]/45 tracking-widest uppercase mb-2">The Challenge</p>
            <div className="flex items-center gap-2.5 mb-3">
              <TrendingUp className="w-5 h-5 text-[#041E3A]/40 shrink-0 transition-colors duration-300 group-hover:text-[#041E3A]/60" />
              <h3 className={`${cardHeading} text-[#041E3A]/65 transition-colors duration-300 group-hover:text-[#041E3A]/80`}>Reactive</h3>
            </div>
            <p className={`${bodyPrimary} text-[#041E3A]/55 leading-relaxed mb-3`}>
              Traditional SEO reacts to Google Trends. By the time a trend peaks (e.g., June), it&apos;s too late to build page authority.
            </p>
            <p className={`${bodyPrimary} text-[#041E3A]/45 leading-snug border-t border-dashed border-[#041E3A]/15 pt-3`}>
              Wait for Google Trends Peak → Create Page →{" "}
              <span className="line-through decoration-[#041E3A]/25">Miss the Season</span>
            </p>
          </div>

          <div
            className="hidden lg:flex items-center justify-center px-3 bg-gradient-to-r from-[#041E3A]/[0.03] to-[#C5A059]/[0.06]"
            aria-hidden
          >
            <div className="w-9 h-9 rounded-full border border-[#C5A059]/30 bg-[#F5F5F0] flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-[#C5A059]" />
            </div>
          </div>

          <div className="rl-plaque rl-plaque--highlight rl-plaque--static group p-4 lg:p-5 bg-gradient-to-br from-[#C5A059]/[0.08] to-white border-b border-[#C5A059]/15 lg:border-b-0">
            <p className="type-label text-[#C5A059] tracking-widest uppercase mb-2">The Shift</p>
            <div className="flex items-center gap-2.5 mb-3">
              <Eye className="w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <h3 className={`${cardHeading} font-semibold`}>Predictive</h3>
            </div>
            <p className={`${bodyPrimary} text-[#041E3A]/85 leading-relaxed`}>
              Google Trends confirms demand. Early signals — from Pinterest and TikTok to WGSN and merchandising & buying teams — arrive before the spike. We act then, not during it.
            </p>
          </div>
        </div>

        <div className="border-t border-[#C5A059]/20 bg-white px-4 py-4 lg:px-5 lg:py-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
            <p className="type-label text-[#C5A059] tracking-widest uppercase">The Strategy</p>
            <p className="type-small text-[#041E3A]/55">Three steps — from early signal to live page.</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-stretch gap-2 md:gap-1.5">
            {STRATEGY_STEPS.map((item, i) => (
              <div key={item.title} className="contents">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  className={cn(
                    "rl-plaque group flex-1 flex flex-col p-3.5 lg:p-4 rounded-xl border min-w-0",
                    i === STRATEGY_STEPS.length - 1
                      ? "rl-plaque--highlight border-[#C5A059]/40 bg-[#C5A059]/[0.05]"
                      : "rl-plaque--solid border-[#041E3A]/8 bg-[#F5F5F0]/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="type-overline text-[#C5A059] tracking-widest">{item.step}</span>
                    <item.icon className="w-4 h-4 text-[#C5A059]/70 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#C5A059]" />
                  </div>
                  <p className="type-small text-[#C5A059]/80 mb-1">{item.phase}</p>
                  <h4 className={`${cardHeading} mb-1.5 leading-snug`}>{item.title}</h4>
                  <p className={`${bodyPrimary} text-[#041E3A]/75 leading-snug`}>{item.text}</p>
                </motion.div>

                {i < STRATEGY_STEPS.length - 1 && (
                  <div className="flex md:hidden items-center justify-center py-0.5 shrink-0" aria-hidden>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]/45 rotate-90" />
                  </div>
                )}
                {i < STRATEGY_STEPS.length - 1 && (
                  <div className="hidden md:flex items-center justify-center px-0.5 shrink-0 self-center" aria-hidden>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]/45" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </SlideFrame>
  );
}
