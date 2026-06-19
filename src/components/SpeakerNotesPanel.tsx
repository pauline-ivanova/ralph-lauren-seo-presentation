"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { CHAPTERS, isSlideAnchor, resolveChapter, type SlideAnchor } from "@/lib/slide-anchors";
import { getSpeakerNotes } from "@/lib/speaker-notes";

function getActiveSlideId(mainEl: HTMLElement) {
  const sections = Array.from(mainEl.querySelectorAll("section[id]")) as HTMLElement[];
  if (sections.length === 0) return CHAPTERS[0].targetId;

  const scrollAnchor = mainEl.scrollTop + mainEl.clientHeight * 0.35;
  let active = sections[0];

  for (const section of sections) {
    if (section.offsetTop <= scrollAnchor + 1) {
      active = section;
    }
  }

  return active.id;
}

export function SpeakerNotesPanel() {
  const [open, setOpen] = useState(false);
  const [activeSlideId, setActiveSlideId] = useState<SlideAnchor | string>(CHAPTERS[0].targetId);

  const notes = getSpeakerNotes(activeSlideId);
  const chapterLabel = CHAPTERS.find((c) => c.id === resolveChapter(activeSlideId))?.label;

  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  useEffect(() => {
    const mainEl = document.getElementById("main-scroll");
    if (!mainEl) return;

    let frame = 0;

    const sync = () => {
      const slideId = getActiveSlideId(mainEl);
      setActiveSlideId(slideId);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };

    mainEl.addEventListener("scroll", handleScroll, { passive: true });
    sync();

    return () => {
      mainEl.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!notes) setOpen(false);
  }, [notes, activeSlideId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "n" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.isContentEditable || target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
      if (!notes) return;
      event.preventDefault();
      toggle();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notes, toggle]);

  if (!notes) return null;

  return (
    <div
      className="fixed z-[56] left-4 md:left-8 max-w-xl w-[calc(100%-2rem)] md:w-full pointer-events-none"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 1rem))" }}
    >
      <div className="pointer-events-auto">
        <AnimatePresence initial={false} mode="wait">
          {open ? (
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-[#041E3A]/12 bg-[#F5F5F0]/97 backdrop-blur-sm shadow-lg overflow-hidden"
            >
              <button
                type="button"
                onClick={toggle}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 border-b border-[#041E3A]/8 hover:bg-[#041E3A]/3 transition-colors text-left"
                aria-expanded
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Mic className="w-3.5 h-3.5 shrink-0 text-[#C5A059]" aria-hidden />
                  <span className="type-overline text-[#C5A059] tracking-[0.15em]">Speaker Notes</span>
                  {chapterLabel && (
                    <span className="type-small text-[#041E3A]/45 truncate hidden sm:inline">
                      · {chapterLabel}
                    </span>
                  )}
                </span>
                <ChevronUp className="w-4 h-4 shrink-0 text-[#041E3A]/40" aria-hidden />
              </button>
              <div className="max-h-[min(28vh,220px)] overflow-y-auto overscroll-contain px-4 py-3">
                <p className="type-small text-[#041E3A]/75 leading-relaxed font-light">{notes}</p>
              </div>
              <p className="px-4 pb-2 type-small text-[#041E3A]/30 hidden sm:block">
                Press <kbd className="font-mono text-[10px] px-1 py-0.5 rounded bg-[#041E3A]/6">N</kbd> to hide
              </p>
            </motion.div>
          ) : (
            <motion.button
              key="trigger"
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={toggle}
              className={cn(
                "inline-flex items-center gap-2 px-3.5 py-2 rounded-full",
                "bg-[#041E3A]/90 text-white/90 shadow-md",
                "hover:bg-[#041E3A] hover:text-white transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:ring-offset-2 focus:ring-offset-[#F5F5F0]"
              )}
              aria-expanded={false}
              aria-label="Show speaker notes"
            >
              <Mic className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden />
              <span className="text-[13px] font-medium">Notes</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
