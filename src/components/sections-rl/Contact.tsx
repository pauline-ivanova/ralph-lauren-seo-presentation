"use client";

import { Briefcase, Layers, Link as LinkIcon, Mail, Phone, Users } from "lucide-react";
import { SlideFrame } from "@/components/ui/SlideFrame";
import { cardHeading } from "@/lib/typography";

const cardClass =
  "rl-plaque rl-plaque--solid border border-[#041E3A]/10 bg-white rounded-xl shadow-sm flex flex-col h-full overflow-hidden";

const contactCardClass = `${cardClass} border-[#C5A059]/25 bg-gradient-to-br from-white to-[#C5A059]/[0.04]`;

const rowClass = "px-4 py-3 flex items-center gap-3 min-h-0";
const iconWrapClass =
  "w-9 h-9 rounded-lg bg-[#C5A059]/12 flex items-center justify-center shrink-0";
const iconClass = "w-5 h-5 text-[#C5A059]";
const valueClass = `${cardHeading} break-words`;

const FIT_POINTS = [
  {
    icon: Briefcase,
    title: "Premium Retail SEO",
    text: "Agency and in-house roles — technical, content and digital PR for luxury and premium fashion brands.",
  },
  {
    icon: Users,
    title: "Cross-Functional Delivery",
    text: "Aligning SEO with Merchandising, PIM and development — the stakeholders this model depends on.",
  },
  {
    icon: Layers,
    title: "Proven at Scale",
    text: "Deploying facets, curated hubs and metadata automation in complex eCommerce environments.",
  },
] as const;

const CONTACT_LINKS = [
  {
    icon: Mail,
    href: "mailto:work.polina.ivanova@gmail.com",
    value: "work.polina.ivanova@gmail.com",
    ariaLabel: "Email work.polina.ivanova@gmail.com",
  },
  {
    icon: Phone,
    href: "tel:+447918329441",
    value: "+44 79 1832 9441",
    ariaLabel: "Phone +44 79 1832 9441",
  },
  {
    icon: LinkIcon,
    href: "https://www.linkedin.com/in/polina-a-ivanova/",
    external: true,
    value: "linkedin.com/in/polina-a-ivanova/",
    ariaLabel: "LinkedIn profile polina-a-ivanova",
  },
] as const;

function CardHeader({ title }: { title: string }) {
  return (
    <div className="px-4 py-3 border-b border-[#041E3A]/10 bg-[#041E3A]/[0.03] shrink-0">
      <h3 className={cardHeading}>{title}</h3>
    </div>
  );
}

export function Contact() {
  return (
    <SlideFrame
      overline="Closing"
      title="I Welcome Your Questions"
      subtitle="Ready to discuss how this model fits Ralph Lauren UK."
      className="space-y-3 md:space-y-4"
      headerClassName="space-y-1 max-w-3xl"
      subtitleClassName="leading-snug"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        <div className={cardClass}>
          <CardHeader title="Why Me?" />
          <div className="flex-1 grid grid-rows-3 divide-y divide-[#041E3A]/8 min-h-0">
            {FIT_POINTS.map((point) => (
              <div key={point.title} className={`${rowClass} items-start`}>
                <div className={iconWrapClass}>
                  <point.icon className={iconClass} aria-hidden strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={valueClass}>{point.title}</p>
                  <p className="type-small text-[#041E3A]/55 mt-0.5 leading-snug">{point.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={contactCardClass}>
          <CardHeader title="Contact Info" />
          <div className="flex-1 grid grid-rows-3 divide-y divide-[#041E3A]/8 min-h-0">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                {...("external" in link && link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`${rowClass} text-[#041E3A]/80 hover:text-[#041E3A] transition-colors group`}
              >
                <div className={`${iconWrapClass} group-hover:bg-[#C5A059]/20 transition-colors`}>
                  <link.icon className={iconClass} aria-hidden strokeWidth={1.75} />
                </div>
                <p className={`${valueClass} min-w-0 flex-1`}>{link.value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
