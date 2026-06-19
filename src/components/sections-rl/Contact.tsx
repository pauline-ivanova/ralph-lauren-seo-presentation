"use client";

import { Check, Mail, Phone, Link as LinkIcon } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";

const FIT_POINTS = [
  {
    title: "eCommerce SEO Strategist",
    text: "Agency and in-house experience delivering technical, content and digital PR strategies for premium retail brands.",
  },
  {
    title: "Predictive, Not Reactive",
    text: "Translating visual trend signals and search data into scalable, inventory-backed SEO opportunities.",
  },
  {
    title: "Commercial Rigor",
    text: "Measuring impact through revenue-linked KPIs — Share of Voice and incremental category revenue, not vanity traffic.",
  },
];

export function Contact() {
  return (
    <SlideFrame
      overline="Contact"
      title="Let's Connect"
      subtitle="I'd welcome the opportunity to discuss how this strategy can drive Ralph Lauren's organic growth."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="rl-plaque rl-plaque--solid group p-6 bg-white border border-[#041E3A]/10 rounded-2xl shadow-sm h-full">
            <h3 className="type-card-title font-serif text-[#041E3A] mb-5">Why Me?</h3>
            <ul className="space-y-5">
              {FIT_POINTS.map((point) => (
                <li key={point.title} className="flex gap-3 items-start">
                  <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#C5A059]/15 flex items-center justify-center">
                    <Check className="w-3 h-3 text-[#C5A059]" />
                  </div>
                  <div>
                    <span className="type-body font-medium text-[#041E3A]">{point.title}</span>
                    <p className="type-small text-[#041E3A]/60 mt-1 leading-snug">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rl-plaque rl-plaque--dark p-6 bg-[#041E3A] text-white rounded-2xl shadow-xl h-full flex flex-col justify-center">
            <p className="type-overline text-[#C5A059] mb-5 tracking-widest uppercase">Contact Info</p>
            <div className="space-y-4">
              <a
                href="mailto:work.polina.ivanova@gmail.com"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/20 group-hover:text-[#C5A059] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="type-body font-medium break-all">work.polina.ivanova@gmail.com</span>
              </a>

              <a
                href="tel:+447918329441"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/20 group-hover:text-[#C5A059] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="type-body font-medium whitespace-nowrap">+44 79 1832 9441</span>
              </a>

              <a
                href="https://www.linkedin.com/in/polina-a-ivanova/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/20 group-hover:text-[#C5A059] transition-colors">
                  <LinkIcon className="w-4 h-4" />
                </div>
                <span className="type-body font-medium break-all">linkedin.com/in/polina-a-ivanova/</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
