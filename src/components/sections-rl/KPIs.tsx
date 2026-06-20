"use client";

import { motion } from "framer-motion";
import { Zap, Eye, ShoppingBag, PoundSterling } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { bodyMuted, cardHeading } from "@/lib/typography";

const KPIS = [
  { icon: Zap, title: "Agility", metric: "Time-to-Index", text: "Days from trend identification to active SERP presence." },
  { icon: Eye, title: "Visibility", metric: "Non-Brand SoV", text: "Share of Voice vs. direct competitors on emerging terms." },
  { icon: ShoppingBag, title: "Quality", metric: "Add-to-Bag Rate", text: "Proves curated inventory matches user intent." },
  { icon: PoundSterling, title: "Commercial", metric: "Incremental Category Revenue", text: "Ensuring new facets drive new sales, not cannibalisation." },
];

export function KPIs() {
  return (
    <SlideFrame
      overline="KPIs"
      title="Measuring True Commercial Impact"
      subtitle="Traffic is a vanity metric. Revenue is the goal."
      className="space-y-3 md:space-y-4"
      headerClassName="space-y-1 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {KPIS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rl-plaque rl-plaque--solid group p-3 md:p-4 border border-[#041E3A]/10 bg-white rounded-xl shadow-sm"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <item.icon className="w-4 h-4 text-[#C5A059] shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <h3 className={cardHeading}>{item.title}</h3>
            </div>
            <p className="type-small font-medium text-[#041E3A]/80 mb-1">{item.metric}</p>
            <p className="type-small text-[#041E3A]/60 leading-snug">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
