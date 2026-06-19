"use client";

import Image from "next/image";
import { CheckCircle2, Mail, Phone, Link as LinkIcon } from "lucide-react";

export function WhyMe() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Why Me?</h2>
          <p className="mt-2 type-subtitle text-zinc-500">
            Why I am the right fit for NOVOS as an SEO Strategist.
          </p>
        </div>
        <Image
          src="/NOVOS_Logo-01.svg"
          alt="NOVOS logo"
          width={120}
          height={32}
          className="h-6 w-auto object-contain opacity-90"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 p-5 bg-zinc-50 border border-zinc-200 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <h3 className="type-card-title font-semibold text-zinc-900 mb-4">Agency Fit</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="mt-0.5 shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#EE7B94]" />
                </div>
                <div>
                  <span className="type-body font-bold text-zinc-900">eCommerce SEO Strategist</span>
                  <p className="type-small text-zinc-600 mt-1 leading-snug">Agency experience delivering integrated technical, content and digital PR strategies for retail clients. Comfortable presenting to stakeholders, managing workflows and owning client outcomes end to end.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="mt-0.5 shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#EE7B94]" />
                </div>
                <div>
                  <span className="type-body font-bold text-zinc-900">Cross-Channel Integration</span>
                  <p className="type-small text-zinc-600 mt-1 leading-snug">Deep understanding of how technical, content and PR work together — core to the NOVOS delivery model for brands such as Boux Avenue in competitive lingerie and nightwear categories.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="mt-0.5 shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#EE7B94]" />
                </div>
                <div>
                  <span className="type-body font-bold text-zinc-900">Commercial &amp; Analytical Rigor</span>
                  <p className="type-small text-zinc-600 mt-1 leading-snug">Translating search data into clear, jargon-free priorities clients understand. Measuring impact through revenue-linked KPIs rather than vanity metrics — aligned with NOVOS&apos;s service-first, sustained growth values.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <div className="p-5 bg-zinc-900 text-white rounded-2xl shadow-xl h-full flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="space-y-4">
              <a href="mailto:work.polina.ivanova@gmail.com" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#EE7B94]/20 group-hover:text-[#EE7B94] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="type-body font-medium break-all">work.polina.ivanova@gmail.com</span>
              </a>
              
              <a href="tel:+447918329441" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#EE7B94]/20 group-hover:text-[#EE7B94] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="type-body font-medium whitespace-nowrap">+44 79 1832 9441</span>
              </a>
              
              <a href="https://www.linkedin.com/in/polina-a-ivanova/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#EE7B94]/20 group-hover:text-[#EE7B94] transition-colors">
                  <LinkIcon className="w-4 h-4" />
                </div>
                <span className="type-body font-medium break-all">linkedin.com/in/polina-a-ivanova/</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
