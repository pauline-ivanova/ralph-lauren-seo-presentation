"use client";



import Image from "next/image";

import { useEffect, useState, useRef, useCallback } from "react";

import { cn } from "@/lib/utils";
import {
  CHAPTERS,
  anchor,
  isSlideAnchor,
  resolveChapter,
  scrollToAnchor,
} from "@/lib/slide-anchors";

import { ArrowUp, Menu, MoreHorizontal, X } from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

export { CHAPTERS };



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



function NavPill({

  item,

  isActive,

  onClick,

  id,

  layoutId,

  className,

}: {

  item: (typeof CHAPTERS)[number];

  isActive: boolean;

  onClick: (e: React.MouseEvent) => void;

  id?: string;

  layoutId?: string;

  className?: string;

}) {

  return (

    <a

      id={id}

      href={`#${item.targetId}`}

      onClick={onClick}

      className={cn(

        "relative inline-flex items-center justify-center min-h-[36px] px-3.5 py-2 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap duration-300 snap-center shrink-0",

        isActive ? "text-white" : "text-[#041E3A]/50 hover:text-[#041E3A] hover:bg-[#041E3A]/5 active:bg-[#041E3A]/10",

        className

      )}

    >

      {isActive && layoutId && (

        <motion.div

          layoutId={layoutId}

          className="absolute inset-0 bg-[#041E3A] rounded-full"

          initial={false}

          transition={{ type: "spring", stiffness: 380, damping: 30 }}

        />

      )}

      <span className="relative z-10">{item.label}</span>

    </a>

  );

}



export function SidebarV3() {

  const [activeSection, setActiveSection] = useState<(typeof CHAPTERS)[number]["id"]>(anchor.title);

  const [scrolled, setScrolled] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);



  const [leftMenuOpen, setLeftMenuOpen] = useState(false);

  const [rightMenuOpen, setRightMenuOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const leftMenuRef = useRef<HTMLDivElement>(null);

  const rightMenuRef = useRef<HTMLDivElement>(null);

  const mobileNavRef = useRef<HTMLDivElement>(null);



  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);



  useEffect(() => {

    if (mobileNavRef.current) {

      const activeEl = document.getElementById(`nav-mobile-${activeSection}`);

      if (activeEl) {

        const container = mobileNavRef.current;

        const scrollLeft = activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;

        container.scrollTo({ left: scrollLeft, behavior: "smooth" });

      }

    }

  }, [activeSection]);



  useEffect(() => {

    const handleClickOutside = (event: MouseEvent) => {

      if (leftMenuRef.current && !leftMenuRef.current.contains(event.target as Node)) {

        setLeftMenuOpen(false);

      }

      if (rightMenuRef.current && !rightMenuRef.current.contains(event.target as Node)) {

        setRightMenuOpen(false);

      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);

  }, []);



  useEffect(() => {

    if (!mobileMenuOpen) return;



    const handleEscape = (event: KeyboardEvent) => {

      if (event.key === "Escape") closeMobileMenu();

    };



    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);

  }, [mobileMenuOpen, closeMobileMenu]);



  useEffect(() => {
    const mainEl = document.getElementById("main-scroll");
    if (!mainEl) return;

    let frame = 0;

    const syncActiveSection = () => {
      const slideId = getActiveSlideId(mainEl);
      setActiveSection(resolveChapter(slideId));

      if (isSlideAnchor(slideId) && window.location.hash !== `#${slideId}`) {
        history.replaceState(null, "", `#${slideId}`);
      }
    };

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      setScrolled(target.scrollTop > 20);

      const scrollHeight = target.scrollHeight - target.clientHeight;
      const progress = scrollHeight > 0 ? (target.scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progress);

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncActiveSection);
    };

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (isSlideAnchor(hash)) {
        scrollToAnchor(hash);
        setActiveSection(resolveChapter(hash));
      }
    };

    mainEl.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    syncActiveSection();

    const initialHash = window.location.hash.slice(1);
    if (isSlideAnchor(initialHash)) {
      requestAnimationFrame(() => {
        scrollToAnchor(initialHash, "auto");
        setActiveSection(resolveChapter(initialHash));
      });
    }

    return () => {
      mainEl.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
      cancelAnimationFrame(frame);
    };
  }, []);



  const scrollToTop = () => {

    const mainEl = document.getElementById("main-scroll");

    if (mainEl) {

      mainEl.scrollTo({ top: 0, behavior: "smooth" });

    }

  };



  const handleNavClick = (targetId: string) => {
    if (scrollToAnchor(targetId)) {
      setActiveSection(resolveChapter(targetId));
    }

    setLeftMenuOpen(false);
    setRightMenuOpen(false);
    setMobileMenuOpen(false);
  };



  const activeIndex = CHAPTERS.findIndex((item) => item.id === activeSection);



  let startIndex = Math.max(0, activeIndex - 2);

  let endIndex = Math.min(CHAPTERS.length - 1, activeIndex + 2);



  if (endIndex - startIndex < 4) {

    if (startIndex === 0) {

      endIndex = Math.min(CHAPTERS.length - 1, startIndex + 4);

    } else if (endIndex === CHAPTERS.length - 1) {

      startIndex = Math.max(0, endIndex - 4);

    }

  }



  const visibleItems = CHAPTERS.slice(startIndex, endIndex + 1);

  const leftHiddenItems = CHAPTERS.slice(0, startIndex);

  const rightHiddenItems = CHAPTERS.slice(endIndex + 1);



  return (

    <>

      <header

        className={cn(

          "fixed top-0 left-0 right-0 z-50 bg-[#F5F5F0]/95 backdrop-blur-sm border-b border-[#041E3A]/10 transition-all duration-300",

          scrolled ? "shadow-sm" : ""

        )}

      >

        {/* Mobile: logo row + full-width chapter strip */}

        <div className="md:hidden">

          <div

            className={cn(

              "flex items-center justify-between gap-3 px-4 transition-all duration-300",

              scrolled ? "py-2" : "py-2.5"

            )}

          >

            <Image

              src="/Ralph_Lauren_logo.svg"

              alt="Ralph Lauren Logo"

              width={180}

              height={50}

              className="w-auto h-6 object-contain shrink min-w-0 max-w-[58%]"

              priority

            />

            <button

              type="button"

              onClick={() => setMobileMenuOpen(true)}

              className="inline-flex items-center justify-center gap-1.5 shrink-0 min-h-[44px] px-3 py-2 -mr-1 text-[#041E3A] rounded-lg hover:bg-[#041E3A]/5 active:bg-[#041E3A]/10 transition-colors"

              aria-label="Open all sections"

              aria-expanded={mobileMenuOpen}

            >

              <Menu className="w-5 h-5 shrink-0" />

              <span className="text-[13px] font-medium whitespace-nowrap">Menu</span>

            </button>

          </div>



          <div className="relative border-t border-[#041E3A]/5">

            <div

              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#F5F5F0] to-transparent"

              aria-hidden

            />

            <div

              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#F5F5F0] to-transparent"

              aria-hidden

            />

            <nav

              ref={mobileNavRef}

              className="flex overflow-x-auto scrollbar-hide scroll-smooth touch-pan-x px-4 py-2 gap-1.5 snap-x snap-mandatory"

              aria-label="Chapter navigation"

            >

              {CHAPTERS.map((item) => {

                const isActive = activeSection === item.id;

                return (

                  <NavPill

                    key={`mobile-${item.id}`}

                    id={`nav-mobile-${item.id}`}

                    item={item}

                    isActive={isActive}

                    layoutId="activeNavBackgroundMobile"

                    onClick={(e) => {

                      e.preventDefault();

                      handleNavClick(item.targetId);

                    }}

                  />

                );

              })}

            </nav>

          </div>

        </div>



        {/* Desktop */}

        <div

          className={cn(

            "hidden md:flex max-w-7xl mx-auto px-6 items-center justify-between gap-0 transition-all duration-300",

            scrolled ? "py-3" : "py-4"

          )}

        >

          <div className="flex-shrink-0 flex items-center gap-4 border-r border-[#041E3A]/10 pr-6 w-[200px]">

            <Image

              src="/Ralph_Lauren_logo.svg"

              alt="Ralph Lauren Logo"

              width={180}

              height={50}

              className="w-auto h-9 object-contain"

            />

          </div>



          <nav className="flex-1 flex justify-center overflow-visible relative" aria-label="Chapter navigation">

            <div className="flex items-center gap-2">

              {startIndex > 0 && (

                <div className="relative" ref={leftMenuRef}>

                  <button

                    type="button"

                    onClick={() => setLeftMenuOpen(!leftMenuOpen)}

                    className={cn(

                      "p-2 text-[#041E3A]/40 hover:text-[#041E3A] transition-colors rounded-full hover:bg-[#041E3A]/5 flex items-center justify-center",

                      leftMenuOpen && "bg-[#041E3A]/5 text-[#041E3A]"

                    )}

                    aria-label="Previous sections"

                    aria-expanded={leftMenuOpen}

                  >

                    <MoreHorizontal className="w-4 h-4" />

                  </button>

                  {leftMenuOpen && (

                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#041E3A]/10 py-2 flex flex-col gap-1 z-50">

                      {leftHiddenItems.map((item) => (

                        <a

                          key={item.id}

                          href={`#${item.targetId}`}

                          onClick={(e) => {

                            e.preventDefault();

                            handleNavClick(item.targetId);

                          }}

                          className="px-4 py-2 text-[13px] font-medium text-[#041E3A]/60 hover:text-[#041E3A] hover:bg-[#F5F5F0] transition-all text-left mx-2 rounded-md"

                        >

                          {item.label}

                        </a>

                      ))}

                    </div>

                  )}

                </div>

              )}



              {visibleItems.map((item) => {

                const isActive = activeSection === item.id;

                return (

                  <NavPill

                    key={item.id}

                    id={`nav-${item.id}`}

                    item={item}

                    isActive={isActive}

                    layoutId="activeNavBackground"

                    className="px-4 py-2"

                    onClick={(e) => {

                      e.preventDefault();

                      handleNavClick(item.targetId);

                    }}

                  />

                );

              })}



              {endIndex < CHAPTERS.length - 1 && (

                <div className="relative" ref={rightMenuRef}>

                  <button

                    type="button"

                    onClick={() => setRightMenuOpen(!rightMenuOpen)}

                    className={cn(

                      "p-2 text-[#041E3A]/40 hover:text-[#041E3A] transition-colors rounded-full hover:bg-[#041E3A]/5 flex items-center justify-center",

                      rightMenuOpen && "bg-[#041E3A]/5 text-[#041E3A]"

                    )}

                    aria-label="Next sections"

                    aria-expanded={rightMenuOpen}

                  >

                    <MoreHorizontal className="w-4 h-4" />

                  </button>

                  {rightMenuOpen && (

                    <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#041E3A]/10 py-2 flex flex-col gap-1 z-50">

                      {rightHiddenItems.map((item) => (

                        <a

                          key={item.id}

                          href={`#${item.targetId}`}

                          onClick={(e) => {

                            e.preventDefault();

                            handleNavClick(item.targetId);

                          }}

                          className="px-4 py-2 text-[13px] font-medium text-[#041E3A]/60 hover:text-[#041E3A] hover:bg-[#F5F5F0] transition-all text-left mx-2 rounded-md"

                        >

                          {item.label}

                        </a>

                      ))}

                    </div>

                  )}

                </div>

              )}

            </div>

          </nav>



          <div className="w-[200px] hidden lg:block" />

        </div>



        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#041E3A]/5 z-50">

          <div

            className="h-full bg-[#C5A059] transition-all duration-75 ease-out"

            style={{ width: `${scrollProgress}%` }}

          />

        </div>

      </header>



      {/* Mobile full-screen section menu */}

      <AnimatePresence>

        {mobileMenuOpen && (

          <>

            <motion.button

              type="button"

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              transition={{ duration: 0.2 }}

              className="fixed inset-0 z-[60] bg-[#041E3A]/40 backdrop-blur-[2px] md:hidden"

              onClick={closeMobileMenu}

              aria-label="Close navigation menu"

            />

            <motion.div

              role="dialog"

              aria-modal="true"

              aria-label="Presentation sections"

              initial={{ y: "-100%" }}

              animate={{ y: 0 }}

              exit={{ y: "-100%" }}

              transition={{ type: "spring", stiffness: 380, damping: 36 }}

              className="fixed top-0 left-0 right-0 z-[70] md:hidden bg-[#F5F5F0] shadow-xl max-h-[85dvh] flex flex-col rounded-b-2xl overflow-hidden"

              style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}

            >

              <div className="flex items-center justify-between px-4 py-3 border-b border-[#041E3A]/10 shrink-0">

                <div>

                  <p className="type-overline text-[#C5A059] tracking-widest">Navigate</p>

                  <p className="text-[15px] font-medium text-[#041E3A] mt-0.5">

                    {CHAPTERS[activeIndex]?.label ?? "Sections"}

                  </p>

                </div>

                <button

                  type="button"

                  onClick={closeMobileMenu}

                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full hover:bg-[#041E3A]/5 active:bg-[#041E3A]/10 transition-colors"

                  aria-label="Close menu"

                >

                  <X className="w-5 h-5 text-[#041E3A]" />

                </button>

              </div>



              <nav className="overflow-y-auto overscroll-contain flex-1 py-2" aria-label="All sections">

                {CHAPTERS.map((item, index) => {

                  const isActive = activeSection === item.id;

                  return (

                    <a

                      key={`drawer-${item.id}`}

                      href={`#${item.targetId}`}

                      onClick={(e) => {

                        e.preventDefault();

                        handleNavClick(item.targetId);

                      }}

                      className={cn(

                        "flex items-center gap-4 mx-3 px-4 py-3.5 rounded-xl transition-colors min-h-[52px]",

                        isActive

                          ? "bg-[#041E3A] text-white"

                          : "text-[#041E3A]/70 hover:bg-[#041E3A]/5 active:bg-[#041E3A]/10"

                      )}

                    >

                      <span

                        className={cn(

                          "flex items-center justify-center w-7 h-7 rounded-full text-[12px] font-semibold shrink-0",

                          isActive ? "bg-white/15 text-white" : "bg-[#041E3A]/8 text-[#041E3A]/60"

                        )}

                      >

                        {index + 1}

                      </span>

                      <span className="text-[15px] font-medium">{item.label}</span>

                    </a>

                  );

                })}

              </nav>



              <div className="px-4 py-3 border-t border-[#041E3A]/10 shrink-0 text-center">

                <p className="text-[12px] text-[#041E3A]/45">

                  {activeIndex + 1} of {CHAPTERS.length} sections

                </p>

              </div>

            </motion.div>

          </>

        )}

      </AnimatePresence>



      <button

        type="button"

        onClick={scrollToTop}

        className={cn(

          "fixed z-[55] p-3 rounded-full bg-[#041E3A] text-white shadow-lg transition-all duration-300 hover:bg-[#C5A059] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:ring-offset-2 flex items-center justify-center",

          "right-4 md:right-8",

          scrolled ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"

        )}

        style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 1rem))" }}

        aria-label="Scroll to top"

      >

        <ArrowUp className="w-5 h-5" />

      </button>

    </>

  );

}


