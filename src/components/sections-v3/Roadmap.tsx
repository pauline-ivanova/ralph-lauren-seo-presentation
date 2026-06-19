"use client";

import { CheckCircle2, Search, MapPin, Code2 } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function Roadmap() {
  return (
    <div className="space-y-3">
      <div>
        <SectionBadge section="Part 3" title="Execution" />
        <h2 className="type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>90-Day Execution Plan</h2>
        <p className="mt-2 type-subtitle text-zinc-500">
          Phased implementation roadmap for the UK market.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {/* Month 1 */}
        <div className="relative">
          <div className="absolute -left-3 top-1 w-5 h-5 rounded-full bg-white border-2 border-zinc-200 flex items-center justify-center">
            <Search className="w-2.5 h-2.5 text-zinc-500" />
          </div>
          <div className="pl-5 border-l border-zinc-200 h-full">
            <h3 className="type-body font-bold text-zinc-900 mb-2">Month 1: Foundation</h3>
            <div className="space-y-2">
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> Technical Audit & Remediation
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Investigate potential indexation inefficiencies, crawlability issues, and parameter handling.</p>
              </div>
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> Strategic Gap Analysis
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Conduct a comprehensive gap analysis against key competitors to identify immediate category opportunities and Digital PR angles.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Month 2 */}
        <div className="relative">
          <div className="absolute -left-3 top-1 w-5 h-5 rounded-full bg-white border-2 border-zinc-200 flex items-center justify-center">
            <MapPin className="w-2.5 h-2.5 text-zinc-500" />
          </div>
          <div className="pl-5 border-l border-zinc-200 h-full">
            <h3 className="type-body font-bold text-zinc-900 mb-2">Month 2: Expansion</h3>
            <div className="space-y-2">
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> High-Yield Optimisations
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Execute immediate metadata and schema updates on high-margin categories — bras, nightwear and gifting — to drive short-term revenue.</p>
              </div>
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> PLP Testing & Rollout
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Prioritise and test new category opportunities identified during semantic and competitor analysis.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Month 3 */}
        <div className="relative">
          <div className="absolute -left-3 top-1 w-5 h-5 rounded-full bg-white border-2 border-zinc-200 flex items-center justify-center">
            <Code2 className="w-2.5 h-2.5 text-zinc-500" />
          </div>
          <div className="pl-5 border-l border-zinc-200 h-full">
            <h3 className="type-body font-bold text-zinc-900 mb-2">Month 3: Optimisation</h3>
            <div className="space-y-2">
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> CRO Integration
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Initiate A/B testing protocols on key landing pages to maximise the conversion rate of acquired organic traffic.</p>
              </div>
              <div className="p-2.5 border border-zinc-200 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h4 className="type-body font-semibold text-zinc-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#EE7B94]" /> Governance Framework
                </h4>
                <p className="type-small text-zinc-600 mt-1.5 leading-snug">Establish automated QA processes to prevent future technical regressions during development cycles.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
