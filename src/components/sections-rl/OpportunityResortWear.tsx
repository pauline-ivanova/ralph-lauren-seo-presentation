"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LayoutTemplate, XCircle } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { UrlLink } from "@/components/ui/UrlLink";
import { slideSources } from "@/lib/data-sources";
import { referenceUrls } from "@/lib/reference-urls";
import { bodyPrimary, overlineAccent } from "@/lib/typography";

const relatedSearches = [
  { label: "Luxury resort wear", premium: true },
  { label: "Luxury resort wear UK", premium: true },
  { label: "Resort wear brands", premium: true },
  { label: "Resort wear for women", premium: false },
  { label: "Resort wear men", premium: false },
  { label: "Resort wear UK", premium: false },
] as const;

type OpportunityResortWearProps = { part: "insight" | "action" };

export function OpportunityResortWear({ part }: OpportunityResortWearProps) {
  if (part === "insight") {
    return (
      <SlideFrame
        overline="Opportunity 3"
        title="Resort Wear — Correct the Architecture, Not the Assortment"
        subtitle="The products are right. The information architecture is wrong."
        sources={slideSources.resortWear.insight}
        className="space-y-5 md:space-y-6"
        headerClassName="space-y-2"
      >
        <div className="space-y-5 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(8.5rem,10rem)_minmax(8.5rem,10rem)_minmax(0,1fr)] gap-4 lg:gap-5 items-stretch">
            <div className="rl-plaque rl-plaque--light p-4 border border-[#041E3A]/10 bg-white/60 rounded-2xl">
              <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-2">UK Volume</p>
              <p className="type-stat font-serif text-[#C5A059] font-light">1.3K</p>
              <p className="type-small text-[#041E3A]/50 mt-2">Commercial intent</p>
            </div>
            <div className="rl-plaque rl-plaque--light p-4 border border-[#041E3A]/10 bg-white/60 rounded-2xl">
              <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-2">KD</p>
              <p className="type-stat font-serif text-[#C5A059] font-light">16%</p>
              <p className="type-small text-[#041E3A]/50 mt-2">Easy · Premium-focused</p>
            </div>

            <div className="rl-plaque rl-plaque--light p-4 lg:p-5 border border-[#041E3A]/10 bg-white/60 rounded-2xl min-w-0">
              <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-2 lg:mb-3">
                Related Searches
              </p>
              <div className="flex flex-wrap gap-1.5 lg:gap-2">
                {relatedSearches.map(({ label, premium }) => (
                  <span
                    key={label}
                    className={
                      premium
                        ? "type-small px-2.5 py-0.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#041E3A]"
                        : "type-small px-2.5 py-0.5 rounded-full border border-[#041E3A]/10 bg-white/80 text-[#041E3A]/70"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
              <p className="type-small text-[#041E3A]/50 mt-2 lg:mt-3">
                Half of queries signal <span className="text-[#C5A059]">luxury</span> — not gifting.
              </p>
            </div>
          </div>

          <p className={`${bodyPrimary} leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-1 max-w-4xl`}>
            <span className={`${overlineAccent} shrink-0 mb-0`}>Intent mismatch</span>
            <span className="text-[#041E3A]/30">·</span>
            <span className="text-[#041E3A]/50">RL houses resort wear under</span>
            <UrlLink href={referenceUrls.ralphLauren.vacationShop} className="text-[#041E3A]/80">
              /gifts/vacation-shop/
            </UrlLink>
            <ArrowRight className="w-4 h-4 text-[#C5A059]/60 shrink-0" aria-hidden />
            <span className="text-[#041E3A]/75">users expect a luxury clothing category.</span>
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
      className="space-y-4 md:space-y-5"
      headerClassName="space-y-1.5 max-w-2xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 items-stretch min-w-0">
        <div className="rl-plaque rl-plaque--light p-3.5 md:p-4 border border-[#041E3A]/10 bg-white/60 rounded-xl space-y-3">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <XCircle className="w-3.5 h-3.5 text-[#041E3A]/40 shrink-0" />
              <span className="type-overline text-[#041E3A] tracking-widest uppercase">Current RL</span>
            </div>
            <UrlLink
              href={referenceUrls.ralphLauren.vacationShop}
              className="line-through decoration-[#041E3A]/25 text-[#041E3A]/45 no-underline hover:text-[#041E3A]/60 hover:no-underline"
            >
              /gifts/vacation-shop/
            </UrlLink>
            <p className="type-small text-[#041E3A]/50 mt-1 leading-snug">
              Signals gifting — not luxury seasonal fashion.
            </p>
          </div>

          <div className="border-t border-[#041E3A]/8 pt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span className="type-overline text-[#041E3A] tracking-widest uppercase">Competitors</span>
            </div>
            <ul className="space-y-1.5 type-small text-[#041E3A]/75 leading-snug">
              <li className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-[#041E3A]/45 shrink-0">Tommy</span>
                <UrlLink href={referenceUrls.tommyHilfiger.resortHub}>/tommy-hilfiger-explore</UrlLink>
              </li>
              <li className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-[#041E3A]/45 shrink-0">Zara</span>
                <UrlLink href={referenceUrls.zara.manBeachwear}>/man-beachwear</UrlLink>
              </li>
              <li className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-[#041E3A]/45 shrink-0">Boss</span>
                <UrlLink href={referenceUrls.hugoBoss.menBeachwear}>/men-beachwear</UrlLink>
                <span className="text-[#041E3A]/25">·</span>
                <UrlLink href={referenceUrls.hugoBoss.menHolidayShop}>/men-holiday-shop</UrlLink>
              </li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rl-plaque rl-plaque--accent group flex flex-col justify-center p-3.5 md:p-4 rounded-xl md:border-l border-[#C5A059]/30 md:pl-6 pt-3.5 md:pt-0 border-t md:border-t-0 border-[#C5A059]/20 bg-white/40 border border-[#041E3A]/8"
        >
          <div className="flex items-center gap-1.5 mb-2.5">
            <LayoutTemplate className="w-3.5 h-3.5 text-[#C5A059]" />
            <p className={`${overlineAccent} mb-0`}>SEO Action</p>
          </div>

          <div className="space-y-2 min-w-0">
            <div className="rl-plaque rl-plaque--light p-3 border border-[#C5A059]/35 bg-[#C5A059]/5 rounded-lg min-w-0">
              <p className={`${overlineAccent} mb-1`}>Option A — Recommended</p>
              <code className="type-code text-[#041E3A] leading-tight break-all">/men/clothing/resort-wear</code>
              <p className="type-small text-[#041E3A]/50 mt-1 leading-snug">Top-level clothing destination</p>
            </div>
            <p className="type-small text-[#041E3A]/35 uppercase tracking-widest text-center py-0.5">or</p>
            <div className="rl-plaque rl-plaque--light p-3 border border-[#041E3A]/10 bg-white/60 rounded-lg min-w-0">
              <p className="type-overline text-[#041E3A]/50 tracking-widest uppercase mb-1">Option B</p>
              <code className="type-code text-[#041E3A] leading-tight break-all">/explore/resort/</code>
              <p className="type-small text-[#041E3A]/50 mt-1 leading-snug">Curated hub — mirrors /explore/tennis-club/</p>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
