"use client";

import { ShoppingCart, Sparkles, LayoutTemplate } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function Pillar4Conversion() {
  return (
    <div className="space-y-5 md:space-y-6">
      <div>
        <SectionBadge section="Part 2" title="Strategic Pillars" pillar="Pillar 3" />
        <h2 className="mt-2 type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Conversion Optimisation</h2>
        <p className="mt-2 type-subtitle text-zinc-500 leading-relaxed">
          Maximising the commercial yield of acquired traffic.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
        {/* Left: CRO & Commercial Alignment */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 p-5 md:p-6 bg-zinc-50 rounded-3xl border border-zinc-200 flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-zinc-200 rounded-2xl">
                <ShoppingCart className="w-5 h-5 text-zinc-900" />
              </div>
              <h3 className="type-card-title font-semibold text-zinc-900" suppressHydrationWarning>CRO & Commercial Alignment</h3>
            </div>
            
            <p className="type-body text-zinc-700 leading-relaxed mb-4" suppressHydrationWarning>
              Implementing iterative A/B testing frameworks to reduce friction in the user journey and increase the session-to-transaction conversion rate on high-traffic category and product pages.
            </p>

            <div className="pt-4 border-t border-zinc-200">
              <div className="p-4 border border-[#EE7B94]/20 rounded-2xl bg-[#EE7B94]/5 shadow-sm">
                <h4 className="type-overline font-semibold text-[#EE7B94] mb-1.5 uppercase tracking-wide">Hypothesis Testing Example</h4>
                <p className="type-body text-zinc-700 font-medium leading-relaxed italic">
                  &ldquo;Does surfacing size guide and fit advice above the fold on bra category pages significantly increase add-to-basket rates?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content & Top-of-Funnel Capture */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 p-5 md:p-6 bg-zinc-50 rounded-3xl border border-zinc-200 flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-zinc-200 rounded-2xl">
                <Sparkles className="w-5 h-5 text-zinc-900" />
              </div>
              <h3 className="type-card-title font-semibold text-zinc-900" suppressHydrationWarning>Content & Top-of-Funnel Capture</h3>
            </div>
            
            <p className="type-body text-zinc-700 leading-relaxed mb-4" suppressHydrationWarning>
              Transforming informational content into powerful acquisition engines tailored to the lingerie and gifting market.
            </p>

            <div className="pt-4 border-t border-zinc-200">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <LayoutTemplate className="w-5 h-5 text-[#EE7B94] shrink-0 mt-0.5" />
                  <p className="type-body text-zinc-700 font-medium leading-relaxed">
                    <strong>Bra Fit &amp; Sizing Hub:</strong> Developing a comprehensive cluster (e.g., bra size calculator, bra fitting guide, sister sizing) to capture high-quality, top-of-funnel traffic specific to the lingerie niche.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <LayoutTemplate className="w-5 h-5 text-[#EE7B94] shrink-0 mt-0.5" />
                  <p className="type-body text-zinc-700 font-medium leading-relaxed">
                    <strong>Seasonal Demand &amp; Gifting Strategy:</strong> Aligning content and category hubs with critical commercial peaks (Valentine&apos;s Day, Bridal Season, Summer Holidays, Christmas) and targeting high-converting gifting queries.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
