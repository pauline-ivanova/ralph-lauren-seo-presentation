"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export const FadeIn = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="w-full min-h-0 max-h-full flex flex-col justify-center"
  >
    {children}
  </motion.div>
);

export const Slide = ({ id, children }: { id: string; children: ReactNode }) => (
  <section
    id={id}
    className="w-full h-[100dvh] snap-start snap-always shrink-0 flex flex-col relative pt-[var(--header-height)] box-border overflow-hidden bg-[#F5F5F0]"
  >
    <div className="slide-inner w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex-1 min-h-0 flex flex-col justify-center overflow-x-hidden overflow-y-auto overscroll-y-auto">
      {children}
    </div>
  </section>
);
