"use client";

import { motion } from "framer-motion";
import { Crown, LayoutTemplate, Shield, Target, TrendingUp, Zap } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { cardHeading } from "@/lib/typography";

const cardClass =
  "rl-plaque rl-plaque--solid border border-[#041E3A]/10 bg-white rounded-xl shadow-sm flex flex-col h-full overflow-hidden";

const rowClass = "px-4 py-3 flex items-start gap-2.5 min-h-0";
const iconClass = "w-4 h-4 text-[#C5A059] shrink-0 mt-0.5";

const OPPORTUNITIES = [
  {
    icon: Zap,
    name: "Crochet",
    path: "/r/crochet",
    text: "Low-effort facet — 14 SKUs ready today.",
    priority: "Start here",
  },
  {
    icon: Crown,
    name: "Tenniscore",
    path: "/explore/tennis-club/",
    text: "Brand-led hub — 270+ SKUs, zero dedicated URL.",
  },
  {
    icon: LayoutTemplate,
    name: "Resort Wear",
    path: "/men/clothing/resort-wear",
    text: "Elevate out of /gifts/ to match premium intent.",
  },
] as const;

const PILLARS = [
  {
    icon: TrendingUp,
    title: "Proactive, not Reactive",
    text: "Anticipate demand via visual signals and PIM syncs.",
  },
  {
    icon: Shield,
    title: "Safe Scalability",
    text: "Strict inventory thresholds prevent facet bloat.",
  },
  {
    icon: Target,
    title: "Business-Focused KPIs",
    text: "Share of Voice and Incremental Revenue — not traffic alone.",
  },
] as const;

function CardHeader({ title }: { title: string }) {
  return (
    <div className="px-4 py-3 border-b border-[#041E3A]/10 bg-[#041E3A]/[0.03] shrink-0">
      <h3 className={cardHeading}>{title}</h3>
    </div>
  );
}

export function Summary() {
  return (
    <SlideFrame
      overline="Summary"
      title="In Summary"
      subtitle="Build authority before the peak — with inventory-backed URLs."
      className="space-y-3 md:space-y-4"
      headerClassName="space-y-1 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col min-h-0"
        >
          <div className={cardClass}>
            <CardHeader title="Three Data-Backed Opportunities" />
            <div className="flex-1 grid grid-rows-3 divide-y divide-[#041E3A]/8 min-h-0">
              {OPPORTUNITIES.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`${rowClass} ${
                    "priority" in item && item.priority
                      ? "bg-gradient-to-r from-[#C5A059]/[0.07] to-white border-l-2 border-l-[#C5A059]/50"
                      : ""
                  }`}
                >
                  <item.icon className={iconClass} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <p className={cardHeading}>
                        {item.name}
                      </p>
                      {"priority" in item && item.priority && (
                        <span className="type-overline text-[#C5A059] tracking-widest uppercase shrink-0 px-1.5 py-0.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10">
                          {item.priority}
                        </span>
                      )}
                    </div>
                    <p className="type-code-inline text-[#041E3A]/65">{item.path}</p>
                    <p className="type-small text-[#041E3A]/55 mt-0.5 leading-snug">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="flex flex-col min-h-0"
        >
          <div className={cardClass}>
            <CardHeader title="The Model" />
            <div className="flex-1 grid grid-rows-3 divide-y divide-[#041E3A]/8 min-h-0">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={rowClass}
                >
                  <pillar.icon className={iconClass} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className={cardHeading}>
                      {pillar.title}
                    </p>
                    <p className="type-small text-[#041E3A]/55 mt-0.5 leading-snug">{pillar.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </SlideFrame>
  );
}
