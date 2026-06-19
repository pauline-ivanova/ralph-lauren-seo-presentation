"use client";

import { SectionBadge } from "@/components/ui/SectionBadge";
import { Evidence } from "@/components/ui/evidence";

export function MarketLandscape() {
  return (
    <div className="space-y-5 md:space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <SectionBadge section="Part 1" title="The Foundation" />
          <h2 className="mt-2 type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>UK Market Positioning</h2>
          <p className="mt-2 type-subtitle text-zinc-500 max-w-2xl leading-relaxed">
            Evaluating our competitive standing within the UK digital landscape.
          </p>
        </div>
        <div className="type-overline text-zinc-400 px-2 mt-2 md:mt-0 whitespace-nowrap">
          *Data Source: Semrush UK
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <Evidence 
          title="Market Share" 
          description="Boux Avenue holds a leading organic position within the UK lingerie market, competing closely with Victoria's Secret, Pour Moi and Bravissimo for high-intent category terms." 
          imageSrc="/competitive-map.png"
        />
        <Evidence 
          title="Keyword Overlap" 
          description="Analysis of shared search visibility reveals direct competition across core category clusters — from bras and knickers to nightwear and gifting." 
          imageSrc="/competitors-list.png"
        />
      </div>
    </div>
  );
}
