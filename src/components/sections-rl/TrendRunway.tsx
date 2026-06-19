"use client";

import { motion } from "framer-motion";
import { Search, Rocket, TrendingUp, Sunset } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

const PHASES_A = [
  {
    icon: Search,
    phase: "Phase 1 · Month -3",
    title: "Identify",
    text: "Monitor Pinterest API, WGSN, and internal 'Zero-Result' searches. Sync with Buying teams.",
  },
  {
    icon: Rocket,
    phase: "Phase 2 · Month -2",
    title: "Stage & Seed",
    text: "Create the URL (e.g. /r/seersucker). Soft launch for Googlebot to crawl and build PageRank.",
  },
];

const PHASES_B = [
  {
    icon: TrendingUp,
    phase: "Phase 3 · Month 0",
    title: "The Peak",
    text: "Google Trends spikes. Inject URL into Mega Menu and 'Trending Now' blocks.",
  },
  {
    icon: Sunset,
    phase: "Phase 4 · Month +2",
    title: "The Sunset",
    text: "Demand drops. Retain if the trend is recurring (e.g., Summer Linen). Redirect only if temporary — to preserve Crawl Budget.",
  },
];

type TrendRunwayProps = { part: "early" | "peak" };

export function TrendRunway({ part }: TrendRunwayProps) {
  const phases = part === "early" ? PHASES_A : PHASES_B;

  return (
    <SlideFrame
      overline="Methodology"
      title="The 4-Phase Trend Runway"
      subtitle={part === "early" ? "A repeatable process to launch trend pages months before demand peaks." : "Amplify at peak. Retain or sunset after."}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {phases.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm space-y-4"
          >
            <p className="type-overline text-[#C5A059] tracking-widest uppercase">{item.phase}</p>
            <item.icon className="w-5 h-5 text-[#041E3A]/60 transition-colors duration-300 group-hover:text-[#C5A059]" />
            <h3 className="type-card-title font-serif text-[#041E3A]">{item.title}</h3>
            <p className="type-body text-[#041E3A]/70 leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
