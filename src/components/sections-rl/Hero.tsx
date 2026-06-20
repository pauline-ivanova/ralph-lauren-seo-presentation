"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { anchor, scrollToAnchor } from "@/lib/slide-anchors";

export function Hero() {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center space-y-8 md:space-y-12 min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative w-64 h-16 md:w-80 md:h-20 mx-auto">
          <Image
            src="/Ralph_Lauren_logo.svg"
            alt="Ralph Lauren"
            fill
            className="object-contain"
            priority
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        className="space-y-4 max-w-3xl"
      >
        <h1 className="type-hero-title font-serif font-bold text-[#041E3A] leading-tight tracking-tight">
          Anticipating Demand: A Proactive SEO Strategy for Ralph Lauren
        </h1>
        <p className="type-subtitle text-[#041E3A]/80 font-normal">
          Identifying, Validating, and Commercialising Emerging Fashion Trends
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href={`#${anchor.theVision}`}
          onClick={(e) => {
            e.preventDefault();
            scrollToAnchor(anchor.theVision);
          }}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#041E3A] text-white font-semibold hover:bg-[#041E3A]/90 transition-colors shadow-md shadow-[#041E3A]/15"
        >
          View Strategy
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/polina-a-ivanova/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#041E3A] border border-[#041E3A]/30 font-semibold hover:bg-[#041E3A]/5 transition-colors shadow-sm"
        >
          Polina Ivanova
        </a>
      </motion.div>
    </div>
  );
}
