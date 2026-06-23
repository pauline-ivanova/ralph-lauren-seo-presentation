"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ChartTooltip } from "@/components/ui/ChartTooltip";
import { Search, ShoppingBag } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import {
  CHART_AXIS_TICK,
  CHART_LEGEND_STYLE,
  CHART_SLIDE_CLASS,
} from "@/lib/chart-theme";
import { UrlLink } from "@/components/ui/UrlLink";
import { slideSources } from "@/lib/data-sources";
import { referenceUrls } from "@/lib/reference-urls";
import { bodyPrimary } from "@/lib/typography";

const trendData = [
  { month: "Jan", pinterest: 20, google: 10 },
  { month: "Feb", pinterest: 45, google: 15 },
  { month: "Mar", pinterest: 85, google: 25 },
  { month: "Apr", pinterest: 100, google: 40 },
  { month: "May", pinterest: 90, google: 70 },
  { month: "Jun", pinterest: 75, google: 100 },
  { month: "Jul", pinterest: 60, google: 90 },
];

type OpportunityCrochetProps = { part: "insight" | "action" };

export function OpportunityCrochet({ part }: OpportunityCrochetProps) {
  if (part === "insight") {
    return (
      <SlideFrame
        overline="Opportunity 1"
        title="Crochet — Low-Effort Revenue Opportunity"
        subtitle="Demand, inventory, and competitor validation already exist — the fastest opportunity to commercialise."
        sources={slideSources.crochet.insight}
        className="space-y-6 md:space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={CHART_SLIDE_CLASS}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#041E3A" opacity={0.08} vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={CHART_AXIS_TICK} />
              <YAxis axisLine={false} tickLine={false} tick={CHART_AXIS_TICK} />
              <Tooltip content={ChartTooltip} />
              <Legend iconType="plainline" wrapperStyle={CHART_LEGEND_STYLE} />
              <Line type="monotone" dataKey="pinterest" name="Pinterest" stroke="#C5A059" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="google" name="Google" stroke="#041E3A" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Opportunity 1"
      title="What I Would Do"
      subtitle="Capture seasonal demand and consolidate existing inventory — without additional merchandising investment."
      sources={slideSources.crochet.action}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Search className="w-4 h-4 text-[#C5A059]" />
              <span className="type-overline text-[#041E3A]/50 tracking-widest uppercase">Demand</span>
            </div>
            <p className={bodyPrimary}>1.0K UK searches (14.5K global). Easy KD (15%). Pinterest peaks in spring; Google peaks in summer.</p>
          </div>
          <div>
            <span className="type-overline text-[#041E3A]/50 tracking-widest uppercase block mb-2">Competitors</span>
            <p className={bodyPrimary}>
              Reiss launched{" "}
              <UrlLink href={referenceUrls.reiss.patternCrochet}>pattern-crochet</UrlLink> facet in May 2026. RL has no equivalent URL.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
              <span className="type-overline text-[#041E3A]/50 tracking-widest uppercase">Inventory</span>
            </div>
            <p className={bodyPrimary}>
              <strong className="font-medium text-[#041E3A]">14</strong> relevant RL SKUs live today — but dispersed across categories.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rl-plaque rl-plaque--accent group flex flex-col justify-center p-6 rounded-2xl md:border-l border-[#C5A059]/30 md:pl-10 pt-6 md:pt-0 border-t md:border-t-0 border-[#C5A059]/20 bg-white/40 border border-[#041E3A]/8"
        >
          <p className="type-overline text-[#C5A059] tracking-widest uppercase mb-3">SEO Action</p>
          <p className={`${bodyPrimary} mb-4`}>
            Launch a dedicated, indexable facet within Men&apos;s/Women&apos;s Shirts & Knitwear.
          </p>
          <code className="type-code text-[#041E3A]">/r/crochet</code>
          <p className="type-small text-[#041E3A]/50 mt-3">Men&apos;s & Women&apos;s Shirts & Knitwear</p>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
