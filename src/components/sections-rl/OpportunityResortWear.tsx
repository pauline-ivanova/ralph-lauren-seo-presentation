"use client";

import { motion } from "framer-motion";
import { ArrowRightLeft, XCircle, CheckCircle2 } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { slideSources } from "@/lib/data-sources";

type OpportunityResortWearProps = { part: "insight" | "action" };

export function OpportunityResortWear({ part }: OpportunityResortWearProps) {
  if (part === "insight") {
    return (
      <SlideFrame
        overline="Opportunity 3"
        title="Resort Wear — Correct the Architecture, Not the Assortment"
        subtitle="The products are right. The information architecture is wrong."
        sources={slideSources.resortWear.insight}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
          <div className="rl-plaque rl-plaque--light p-5 border border-[#041E3A]/10 bg-white/60 rounded-2xl">
            <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-2">UK Search Volume</p>
            <p className="type-stat font-serif text-[#C5A059] font-light">1.3K</p>
            <p className="type-small text-[#041E3A]/50 mt-2">Highly commercial · premium-focused</p>
          </div>
          <p className="type-body text-[#041E3A]/75 leading-relaxed">
            RL houses resort wear under <code className="type-code-inline text-[#041E3A]/80">/gifts/vacation-shop/</code> — signals &apos;gifting&apos;, not &apos;luxury seasonal fashion&apos;.
          </p>
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Opportunity 3"
      title="What I Would Do"
      subtitle="Match premium search intent to the right URL — improving rankings and conversion without changing the product assortment."
      sources={slideSources.resortWear.action}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-[#041E3A]/50" />
              <span className="type-overline text-[#041E3A] tracking-widest uppercase">Current RL</span>
            </div>
            <code className="type-code-inline text-[#041E3A]/70">/gifts/vacation-shop/</code>
          </div>
          <ArrowRightLeft className="w-5 h-5 text-[#C5A059]/50" />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
              <span className="type-overline text-[#041E3A] tracking-widest uppercase">Competitors</span>
            </div>
            <p className="type-body text-[#041E3A]/75">
              Tommy Hilfiger: top-level Resort hub. Zara & Boss: dedicated Beachwear / Holiday clothing categories.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rl-plaque rl-plaque--accent group space-y-6 p-6 rounded-2xl md:border-l border-[#C5A059]/30 md:pl-10 pt-6 md:pt-0 border-t md:border-t-0 border-[#C5A059]/20 bg-white/40 border border-[#041E3A]/8"
        >
          <div className="rl-plaque rl-plaque--light p-4 border border-[#041E3A]/10 bg-white/60 rounded-xl">
            <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-2">Option A</p>
            <code className="type-code text-[#041E3A]">/men/clothing/resort-wear</code>
            <p className="type-small text-[#041E3A]/50 mt-2">Top-level clothing destination</p>
          </div>
          <p className="type-small text-[#041E3A]/40 uppercase tracking-widest text-center">or</p>
          <div className="rl-plaque rl-plaque--light p-4 border border-[#041E3A]/10 bg-white/60 rounded-xl">
            <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-2">Option B</p>
            <code className="type-code text-[#041E3A]">/explore/</code>
            <p className="type-small text-[#041E3A]/50 mt-2">Dedicated hub</p>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
