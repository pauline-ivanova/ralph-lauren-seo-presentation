"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { anchor, scrollToAnchor } from "@/lib/slide-anchors";

export function Hero() {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center space-y-10 md:space-y-14 min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative w-56 h-14 md:w-72 md:h-16 mx-auto">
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
        className="space-y-5 max-w-3xl"
      >
        <h1 className="type-title font-serif text-[#041E3A] leading-tight">
          Anticipating Demand: A Proactive SEO Strategy for Ralph Lauren
        </h1>
        <p className="type-subtitle text-[#041E3A]/60 font-light">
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
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#041E3A] text-white font-medium hover:bg-[#041E3A]/90 transition-colors"
        >
          View Strategy
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/polina-a-ivanova/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#041E3A] border border-[#041E3A]/15 font-medium hover:bg-[#041E3A]/5 transition-colors shadow-sm"
        >
          Polina Ivanova
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="pt-4 w-full max-w-xs mx-auto"
      >
        <p className="type-overline text-[#041E3A]/40 tracking-[0.2em] uppercase">
          SEO Manager Candidate
        </p>
      </motion.div>
    </div>
  );
}
