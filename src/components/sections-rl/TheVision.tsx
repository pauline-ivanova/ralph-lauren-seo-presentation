"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Eye, Zap } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

type TheVisionProps = { part: "shift" | "strategy" };

export function TheVision({ part }: TheVisionProps) {
  if (part === "shift") {
    return (
      <SlideFrame
        overline="The Vision"
        title="From Reactive to Predictive SEO"
        subtitle="Build page authority before the peak — not during it."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h3 className="type-overline text-[#041E3A] tracking-widest uppercase">The Challenge</h3>
              <p className="type-body text-[#041E3A]/70 leading-relaxed">
                Traditional SEO reacts to Google Trends. By the time a trend peaks (e.g., June), it&apos;s too late to build page authority.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="type-overline text-[#041E3A] tracking-widest uppercase">The Shift</h3>
              <p className="type-body text-[#041E3A]/70 leading-relaxed">
                Google Trends confirms demand. Visual platforms (Pinterest, TikTok) reveal emerging demand earlier.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="rl-plaque rl-plaque--muted group p-5 border border-[#041E3A]/15 bg-white/50">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-4 h-4 text-[#041E3A]/40 transition-colors duration-300 group-hover:text-[#041E3A]/60" />
                <h4 className="type-card-title font-serif text-[#041E3A]/50">Reactive</h4>
              </div>
              <p className="type-small text-[#041E3A]/50">Wait for Google Trends Peak → Create Page → Miss the Season</p>
            </div>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-[#C5A059]/60 rotate-90 lg:rotate-0" />
            </div>
            <div className="rl-plaque rl-plaque--highlight group p-5 border border-[#041E3A]/30 bg-white">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="w-4 h-4 text-[#C5A059] transition-colors duration-300 group-hover:text-[#C5A059]" />
                <h4 className="type-card-title font-serif text-[#041E3A]">Predictive</h4>
              </div>
              <p className="type-small text-[#041E3A]/70">Spot Early Signals → Build Authority → Capture the Peak</p>
            </div>
          </motion.div>
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="The Vision"
      title="The Strategy"
      subtitle="Identify early, validate with data, execute before the mass-market search spike."
    >
      <ul className="space-y-8 max-w-2xl">
        {[
          {
            icon: Eye,
            title: "Identify Early",
            text: "Leverage visual platforms and internal data.",
          },
          {
            icon: TrendingUp,
            title: "Validate",
            text: "Cross-reference search volume with PIM inventory before committing.",
          },
          {
            icon: Zap,
            title: "Execute Proactively",
            text: "Deploy scalable facets and hubs before the mass-market search spike.",
          },
        ].map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rl-row flex gap-5 p-3 -mx-3 rounded-xl"
          >
            <item.icon className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" />
            <div>
              <h3 className="type-card-title font-serif text-[#041E3A] mb-1">{item.title}</h3>
              <p className="type-body text-[#041E3A]/70">{item.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </SlideFrame>
  );
}
