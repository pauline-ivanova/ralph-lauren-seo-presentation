"use client";

import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Crown, AlertTriangle, LayoutTemplate } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { CHART_AXIS_TICK, CHART_SLIDE_CLASS, CHART_TOOLTIP_STYLE } from "@/lib/chart-theme";
import { UrlLink } from "@/components/ui/UrlLink";
import { slideSources } from "@/lib/data-sources";
import { referenceUrls } from "@/lib/reference-urls";
import { bodyPrimary } from "@/lib/typography";

const fiveYearData = [
  { year: "2022", interest: 30 },
  { year: "2023", interest: 45 },
  { year: "2024", interest: 55 },
  { year: "2025", interest: 70 },
  { year: "2026", interest: 100 },
];

type OpportunityTenniscoreProps = { part: "insight" | "action" };

export function OpportunityTenniscore({ part }: OpportunityTenniscoreProps) {
  if (part === "insight") {
    return (
      <SlideFrame
        overline="Opportunity 2"
        title="Tenniscore — Brand Authority Without Search Visibility"
        subtitle="Ralph Lauren owns the cultural authority — but not the search visibility."
        sources={slideSources.tenniscore.insight}
        className="space-y-6 md:space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={CHART_SLIDE_CLASS}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={fiveYearData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#041E3A" opacity={0.08} vertical={false} />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={CHART_AXIS_TICK} />
              <YAxis axisLine={false} tickLine={false} tick={CHART_AXIS_TICK} />
              <Tooltip
                contentStyle={CHART_TOOLTIP_STYLE}
                formatter={(value) => [`${value} Index`, "Interest"]}
              />
              <Line type="monotone" dataKey="interest" stroke="#C5A059" strokeWidth={2} dot={{ r: 3, fill: "#041E3A" }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Opportunity 2"
      title="What I Would Do"
      subtitle="Aggregate scattered inventory into a single high-intent destination — converting brand equity into searchable, rankable URLs."
      sources={slideSources.tenniscore.action}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <div className="space-y-6">
          <p className={bodyPrimary}>
            <strong className="font-medium text-[#041E3A]">Demand:</strong> &apos;Tennis outfit&apos; drives 1.9K UK / 21K global searches. Tennis aesthetic at a 5-year peak in 2026.
          </p>
          <div className="rl-plaque rl-plaque--light group p-5 bg-white/60 border border-[#041E3A]/10">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-[#C5A059]" />
              <span className="type-overline text-[#041E3A] tracking-widest uppercase">Inventory</span>
            </div>
            <p className={bodyPrimary}>
              Hugo Boss runs{" "}
              <UrlLink href={referenceUrls.hugoBoss.menTennisAndPadel}>/men-tennis-and-padel/</UrlLink>. RL has{" "}
              <strong className="font-medium">271</strong> polos and <strong className="font-medium">16</strong> pleated skirts — zero dedicated tennis apparel URLs.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Crown className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
            <p className={bodyPrimary}>
              Most brands borrow the trend; RL already lives it.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rl-plaque rl-plaque--accent group flex flex-col justify-center p-6 rounded-2xl md:border-l border-[#C5A059]/30 md:pl-10 pt-6 md:pt-0 border-t md:border-t-0 border-[#C5A059]/20 bg-white/40 border border-[#041E3A]/8"
        >
          <div className="flex items-center gap-2 mb-3">
            <LayoutTemplate className="w-4 h-4 text-[#C5A059]" />
            <p className="type-overline text-[#C5A059] tracking-widest uppercase">SEO Action</p>
          </div>
          <p className={`${bodyPrimary} mb-4`}>
            Launch a curated, cross-category hub to aggregate scattered inventory.
          </p>
          <code className="type-code text-[#041E3A]">/explore/tennis-club/</code>
          <ul className="mt-4 space-y-1 type-small text-[#041E3A]/50">
            <li>Men&apos;s Polos & Whites</li>
            <li>Women&apos;s Pleated Skirts</li>
            <li>Accessories & Caps</li>
          </ul>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
