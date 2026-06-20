"use client";

import { motion } from "framer-motion";
import { Search, Rocket, TrendingUp, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { bodyPrimary, cardHeading } from "@/lib/typography";

const PHASES = [
  {
    icon: Search,
    month: "Month -3",
    title: "Identify",
    lines: [
      "Monitor Pinterest Trends, WGSN, and internal zero-result searches.",
      "Sync with Buying teams.",
    ],
    peak: false,
  },
  {
    icon: Rocket,
    month: "Month -2",
    title: "Stage & Seed",
    lines: [
      "Create the URL (e.g. /r/crochet).",
      "Live but not in nav — let Googlebot crawl and build PageRank.",
    ],
    peak: false,
  },
  {
    icon: TrendingUp,
    month: "Month 0",
    title: "The Peak",
    lines: [
      "Google Trends spikes.",
      "Inject URL into Mega Menu and 'Trending Now' blocks.",
    ],
    peak: true,
  },
  {
    icon: Sunset,
    month: "Month +2",
    title: "The Sunset",
    lines: [
      "Retain recurring seasonal URLs (e.g. Summer Linen).",
      "Redirect one-off trends only — protect crawl budget.",
    ],
    peak: false,
  },
] as const;

function PhaseCaption({ lines }: { lines: readonly string[] }) {
  return (
    <div className="space-y-1">
      {lines.map((line) => (
        <p key={line} className={bodyPrimary}>
          {line}
        </p>
      ))}
    </div>
  );
}

function PhaseDot({ peak }: { peak: boolean }) {
  return (
    <div
      className={cn(
        "relative z-10 rounded-full box-border bg-[#F5F5F0]",
        peak
          ? "w-6 h-6 border-[3px] border-[#C5A059] ring-4 ring-[#C5A059]/15"
          : "w-3.5 h-3.5 border-2 border-[#041E3A]/30",
      )}
    >
      {peak && <div className="absolute inset-[3px] rounded-full bg-[#C5A059]" />}
    </div>
  );
}

export function TrendRunway() {
  return (
    <SlideFrame
      overline="Methodology"
      title="The 4-Phase Trend Runway"
      subtitle="Identify early → seed authority → amplify at peak → retain or sunset."
      className="space-y-8 md:space-y-10"
      subtitleClassName="text-[#041E3A]/80 font-normal"
    >
      {/* Desktop: unified runway grid — one track row, line through dot centres */}
      <div className="hidden lg:grid lg:grid-cols-4 lg:gap-x-3 xl:gap-x-5 w-full">
        {/* Row 1 — labels above the track */}
        {PHASES.map((phase, i) => (
          <motion.div
            key={`label-${phase.title}`}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col items-center text-center pb-5"
          >
            <phase.icon
              className={cn(
                "mb-1.5 shrink-0",
                phase.peak ? "w-5 h-5 text-[#C5A059]" : "w-4 h-4 text-[#041E3A]/50",
              )}
              strokeWidth={phase.peak ? 2 : 1.75}
            />
            <h3
              className={cn(
                `${cardHeading} leading-snug`,
                phase.peak ? "text-[#041E3A] font-semibold" : "text-[#041E3A]/90",
              )}
            >
              {phase.title}
            </h3>
          </motion.div>
        ))}

        {/* Row 2 — shared track: line centred on dots */}
        <div className="col-span-4 relative h-6 flex items-center">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[6%] right-[3%] top-1/2 -translate-y-1/2 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#041E3A]/10 via-[#C5A059]/45 to-[#C5A059]/25"
            aria-hidden
          />
          <div className="grid grid-cols-4 w-full">
            {PHASES.map((phase, i) => (
              <motion.div
                key={`dot-${phase.title}`}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="flex items-center justify-center h-6"
              >
                <PhaseDot peak={phase.peak} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 3 — month markers on the axis */}
        {PHASES.map((phase, i) => (
          <motion.p
            key={`month-${phase.title}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 + i * 0.05 }}
            className={cn(
              "text-center type-overline tracking-widest uppercase mt-1.5",
              phase.peak ? "text-[#C5A059]" : "text-[#C5A059]/80",
            )}
          >
            {phase.month}
          </motion.p>
        ))}

        {/* Row 4 — captions hang from each milestone */}
        {PHASES.map((phase, i) => (
          <motion.div
            key={`caption-${phase.title}`}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22 + i * 0.05 }}
            className={cn(
              "text-center px-0.5 pt-3 mt-2 border-t",
              phase.peak ? "border-[#C5A059]/40" : "border-[#041E3A]/10",
            )}
          >
            <PhaseCaption lines={phase.lines} />
          </motion.div>
        ))}
      </div>

      {/* Mobile / tablet: vertical timeline */}
      <div className="lg:hidden space-y-0">
        {PHASES.map((phase, i) => {
          const isLast = i === PHASES.length - 1;

          return (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center w-5 shrink-0">
                <div className="flex items-center justify-center h-5 shrink-0">
                  <PhaseDot peak={phase.peak} />
                </div>
                {!isLast && (
                  <div className="w-px flex-1 min-h-[2rem] bg-[#C5A059]/30 my-1" aria-hidden />
                )}
              </div>

              <div className={cn("flex-1 min-w-0 pb-8", isLast && "pb-0")}>
                <div className="flex items-center gap-2 mb-1">
                  <phase.icon
                    className={cn(
                      "w-4 h-4 shrink-0",
                      phase.peak ? "text-[#C5A059]" : "text-[#041E3A]/55",
                    )}
                  />
                  <h3 className={cardHeading}>{phase.title}</h3>
                  <span className="type-overline text-[#C5A059] tracking-widest uppercase ml-auto shrink-0">
                    {phase.month}
                  </span>
                </div>
                <PhaseCaption lines={phase.lines} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </SlideFrame>
  );
}
