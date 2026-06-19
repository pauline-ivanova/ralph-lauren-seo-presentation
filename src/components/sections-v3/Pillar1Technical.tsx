"use client";

import { ShieldAlert, Filter, PackageX } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function Pillar1Technical() {
  return (
    <div className="space-y-5 md:space-y-6">
      <div>
        <SectionBadge section="Part 2" title="Strategic Pillars" pillar="Pillar 1" />
        <h2 className="mt-2 type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Technical Foundation</h2>
        <p className="mt-2 type-subtitle text-zinc-500 leading-relaxed">
          Optimising crawl budget and indexation efficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
        {/* Left: The Problem */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 p-5 md:p-6 bg-[#EE7B94]/5 rounded-3xl border border-[#EE7B94]/10 flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-[#EE7B94]/10 rounded-2xl">
                <ShieldAlert className="w-5 h-5 text-[#EE7B94]" />
              </div>
              <h3 className="type-card-title font-semibold text-[#EE7B94]" suppressHydrationWarning>Potential Crawl Efficiency Opportunity</h3>
            </div>
            
            <p className="type-body text-zinc-700 leading-relaxed" suppressHydrationWarning>
              Initial review suggests the faceted navigation architecture may generate numerous low-value URLs (e.g. size + colour + style permutations across bras, knickers and nightwear). Without careful parameter control, this can lead to inefficient crawling and indexation, potentially delaying visibility for high-priority, revenue-generating inventory. This is a key area that warrants further investigation using GSC Crawl Stats and log files.
            </p>
          </div>
        </div>

        {/* Right: The Solution */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="mb-4">
            <h3 className="type-card-title font-semibold text-zinc-900" suppressHydrationWarning>The Resolution</h3>
          </div>
          
          <div className="grid gap-3 md:gap-4">
            <div className="flex gap-4 p-4 md:p-5 border border-zinc-200 rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group">
              <div className="w-11 h-11 rounded-2xl bg-zinc-100 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#EE7B94]/5 group-hover:text-[#EE7B94]">
                <Filter className="w-5 h-5" />
              </div>
              <div>
                <h4 className="type-body font-semibold text-zinc-900" suppressHydrationWarning>Faceted Navigation Control</h4>
                <p className="type-small text-zinc-500 mt-1.5 leading-relaxed" suppressHydrationWarning>Implementing strict parameter handling to consolidate indexing signals onto commercially viable category pages, eliminating duplicate and thin content paths across size, colour and collection filters.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 md:p-5 border border-zinc-200 rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group">
              <div className="w-11 h-11 rounded-2xl bg-zinc-100 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#EE7B94]/5 group-hover:text-[#EE7B94]">
                <PackageX className="w-5 h-5" />
              </div>
              <div>
                <h4 className="type-body font-semibold text-zinc-900" suppressHydrationWarning>Product Retirement Strategy Review</h4>
                <p className="type-small text-zinc-500 mt-1.5 leading-relaxed" suppressHydrationWarning>Evaluating the approach to out-of-stock or discontinued lines to ensure redirect protocols and related-product logic preserve link equity and prevent user bounce.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
