"use client";

import { motion } from "framer-motion";
import { Zap, Eye, ShoppingBag, PoundSterling } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

const KPI_SET_A = [
  { icon: Zap, title: "Agility", metric: "Time-to-Index", text: "Days from trend identification to active SERP presence." },
  { icon: Eye, title: "Visibility", metric: "Non-Brand SoV", text: "Share of Voice vs. direct competitors on emerging terms." },
];

const KPI_SET_B = [
  { icon: ShoppingBag, title: "Quality", metric: "Add-to-Bag Rate", text: "Proves curated inventory matches user intent." },
  { icon: PoundSterling, title: "Commercial", metric: "Incremental Category Revenue", text: "Ensuring new facets drive new sales, not cannibalisation." },
];

type KPIsProps = { part: "growth" | "commercial" };

export function KPIs({ part }: KPIsProps) {
  const items = part === "growth" ? KPI_SET_A : KPI_SET_B;

  return (
    <SlideFrame
      overline="KPIs"
      title="Measuring True Commercial Impact"
      subtitle={part === "growth" ? "Traffic is a vanity metric. Revenue is the goal." : "Quality and revenue — does it convert?"}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm space-y-3"
          >
            <item.icon className="w-5 h-5 text-[#C5A059] transition-transform duration-300 group-hover:scale-110" />
            <h3 className="type-card-title font-serif text-[#041E3A]">{item.title}</h3>
            <p className="type-label text-[#041E3A]/80">{item.metric}</p>
            <p className="type-body text-[#041E3A]/60 leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
