"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Database, Link as LinkIcon } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { bodyMuted, bodyPrimary, cardHeading, overlineMuted } from "@/lib/typography";

const cardClass =
  "rl-plaque rl-plaque--solid group p-3 md:p-4 border border-[#041E3A]/10 bg-white rounded-xl shadow-sm h-full flex flex-col";

const innerBoxClass =
  "rounded-lg border border-[#041E3A]/8 bg-[#041E3A]/[0.02] p-2.5 space-y-2 flex-1";

export function TechnicalExecution() {
  return (
    <SlideFrame
      overline="Technical Execution"
      title="Safe & Scalable"
      subtitle="Scale trend pages safely — without creating thousands of low-value URLs."
      className="space-y-3 md:space-y-4"
      headerClassName="space-y-1 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cardClass}
        >
          <ShieldCheck className="w-4 h-4 text-[#C5A059] mb-2" />
          <h3 className={`${cardHeading} mb-2`}>
            Controlled Indexation
          </h3>
          <p className={`${bodyPrimary} mb-2`}>
            Existing static URLs — closed by default to prevent facet bloat.
          </p>
          <div className={innerBoxClass}>
            <div>
              <p className={overlineMuted}>Default</p>
              <code className="block type-code-inline text-[#041E3A]/55 leading-snug">
                /r/[facet]
              </code>
              <p className="type-small text-[#041E3A]/50 leading-snug mt-1">
                <code className="type-code-inline">noindex</code> · canonical → parent category
              </p>
            </div>
            <p className="type-small text-[#041E3A]/25 text-center leading-none">↓</p>
            <div>
              <p className={overlineMuted}>Opens via 4 gates</p>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-0.5 type-small text-[#041E3A]/55 leading-snug">
                <li>Search Demand</li>
                <li>Inventory (&gt;10 SKUs)</li>
                <li>Business Relevance</li>
                <li className="text-[#C5A059] font-medium">SEO Final Approval</li>
              </ul>
            </div>
            <p className="type-small text-[#041E3A]/25 text-center leading-none">↓</p>
            <div>
              <p className={overlineMuted}>Approved · /r/crochet</p>
              <p className="type-small text-[#041E3A]/50 leading-snug">
                Self-referencing canonical · <code className="type-code-inline">index, follow</code>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className={cardClass}
        >
          <Database className="w-4 h-4 text-[#C5A059] mb-2" />
          <h3 className={`${cardHeading} mb-2`}>
            Dynamic Metadata
          </h3>
          <p className={`${bodyPrimary} mb-2`}>
            Title, H1 &amp; meta description — generated from one rule.
          </p>
          <div className={innerBoxClass}>
            <div>
              <p className={overlineMuted}>Template</p>
              <code className="block type-code-inline text-[#041E3A]/55 leading-snug">
                [Buy] [Gender] [Facet] [Category] | Ralph Lauren UK
              </code>
            </div>
            <p className="type-small text-[#041E3A]/25 text-center leading-none">↓</p>
            <div>
              <p className={overlineMuted}>Example · /r/crochet</p>
              <p className="type-small text-[#041E3A]/40 mb-0.5">Title</p>
              <code className="block type-code-inline text-[#C5A059] leading-snug">
                Buy Men&apos;s Crochet Shirts | Ralph Lauren UK
              </code>
              <p className="type-small text-[#041E3A]/40 mt-1.5 mb-0.5">H1</p>
              <code className="block type-code-inline text-[#041E3A]/55 leading-snug">
                Men&apos;s Crochet Shirts
              </code>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className={cardClass}
        >
          <LinkIcon className="w-4 h-4 text-[#C5A059] mb-2" />
          <h3 className={`${cardHeading} mb-2`}>
            Agile Internal Linking
          </h3>
          <p className={`${bodyPrimary} mb-2`}>
            Flow PageRank to new URLs — no orphan pages, no per-trend dev work.
          </p>
          <div className={innerBoxClass}>
            <div>
              <p className={overlineMuted}>Base</p>
              <p className="type-small text-[#041E3A]/55 leading-snug">
                Breadcrumbs &amp; left-nav filters on every PLP.
              </p>
              <code className="block type-code-inline text-[#041E3A]/45 leading-snug mt-1">
                Home › Men › Shirts › Crochet
              </code>
            </div>
            <div>
              <p className={overlineMuted}>Contextual</p>
              <p className="type-small text-[#041E3A]/55 leading-snug mb-1.5">
                &apos;Trending Now&apos; modules on parent PLPs — driven by search demand.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="rl-tag type-small text-[#041E3A]/50 py-0.5 px-2">Crochet</span>
                <span className="rl-tag type-small text-[#041E3A]/50 py-0.5 px-2">Linen</span>
                <span className="rl-tag type-small text-[#041E3A]/50 py-0.5 px-2">Seersucker</span>
              </div>
            </div>
            <div>
              <p className={overlineMuted}>Peak</p>
              <p className="type-small text-[#041E3A]/55 leading-snug">
                Mega Menu injection at season peak — maximum crawl &amp; PageRank signal.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
