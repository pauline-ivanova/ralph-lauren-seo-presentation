"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Database, Link as LinkIcon } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

type TechnicalExecutionProps = { part: "indexation" | "linking" };

export function TechnicalExecution({ part }: TechnicalExecutionProps) {
  if (part === "indexation") {
    return (
      <SlideFrame
        overline="Technical Execution"
        title="Safe & Scalable"
        subtitle="Scale trend pages safely — without creating thousands of low-value URLs."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] mb-4 transition-transform duration-300 group-hover:scale-110" />
            <h3 className="type-card-title font-serif text-[#041E3A] mb-3">Controlled Indexation</h3>
            <p className="type-body text-[#041E3A]/70 mb-4">
              Facets remain <code className="type-code-inline text-[#041E3A]/80">noindex</code> by default. Opened only if they pass four gates:
            </p>
            <ul className="space-y-2 type-small text-[#041E3A]/60">
              <li>Search Demand</li>
              <li>Inventory (&gt;10 SKUs)</li>
              <li>Business Relevance</li>
              <li className="text-[#C5A059] font-medium">SEO Final Approval</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rl-plaque rl-plaque--solid group p-6 border border-[#041E3A]/10 bg-white rounded-2xl shadow-sm"
          >
            <Database className="w-5 h-5 text-[#C5A059] mb-4 transition-transform duration-300 group-hover:scale-110" />
            <h3 className="type-card-title font-serif text-[#041E3A] mb-3">Dynamic Metadata</h3>
            <p className="type-body text-[#041E3A]/70 mb-4">
              Rule-based templates scale without manual copywriting.
            </p>
            <code className="block type-code-inline text-[#041E3A]/60 mb-2">
              [Buy] [Gender] [Facet] [Category] | Ralph Lauren UK
            </code>
            <code className="block type-code-inline text-[#C5A059]">
              Buy Men&apos;s Crochet Shirts | Ralph Lauren UK
            </code>
          </motion.div>
        </div>
      </SlideFrame>
    );
  }

  return (
    <SlideFrame
      overline="Technical Execution"
      title="Agile Internal Linking"
      subtitle="Flow PageRank to new trend pages without constant developer support."
    >
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <LinkIcon className="w-5 h-5 text-[#C5A059] mb-4" />
          <div className="space-y-4">
            <p className="type-body text-[#041E3A]/75">
              <strong className="font-medium text-[#041E3A]">Base:</strong> Breadcrumbs and left-nav filters on every PLP.
            </p>
            <p className="type-body text-[#041E3A]/75">
              <strong className="font-medium text-[#041E3A]">Contextual:</strong> Automated &apos;Trending Now&apos; modules on parent PLPs to flow PageRank.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="pt-6 border-t border-[#041E3A]/10"
        >
          <p className="type-overline text-[#041E3A]/40 tracking-widest uppercase mb-3">Example module</p>
          <div className="flex gap-4">
            <span className="rl-tag type-small text-[#041E3A]/60">Crochet</span>
            <span className="rl-tag type-small text-[#041E3A]/60">Linen</span>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
