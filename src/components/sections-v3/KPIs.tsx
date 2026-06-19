"use client";

import { LineChart, Layers, Megaphone, Activity } from "lucide-react";

export function KPIs() {
  const kpis = [
    {
      title: "Incremental\nRevenue",
      subtitle: "Primary Objective",
      description: "Direct revenue generated from non-brand organic sessions",
      icon: <LineChart className="w-5 h-5 text-zinc-900" />,
      colorClass: "group-hover:bg-[#EE7B94]/10 group-hover:text-[#EE7B94]"
    },
    {
      title: "Indexation\nEfficiency",
      subtitle: "Technical Health",
      description: "Ratio of crawled pages to revenue-generating indexed URLs",
      icon: <Layers className="w-5 h-5 text-zinc-900" />,
      colorClass: "group-hover:bg-[#EE7B94]/10 group-hover:text-[#EE7B94]"
    },
    {
      title: "Category\nOwnership",
      subtitle: "Market Position",
      description: "Increase non-brand visibility across core pillars: bras, lingerie, nightwear, swimwear, and gifting.",
      icon: <Megaphone className="w-5 h-5 text-zinc-900" />,
      colorClass: "group-hover:bg-[#EE7B94]/10 group-hover:text-[#EE7B94]"
    },
    {
      title: "Conversion\nRate",
      subtitle: "Commercial Yield",
      description: "Session-to-transaction ratio for organic landing pages",
      icon: <Activity className="w-5 h-5 text-zinc-900" />,
      colorClass: "group-hover:bg-[#EE7B94]/10 group-hover:text-[#EE7B94]"
    }
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="type-title font-bold tracking-tight text-zinc-900 mb-2" suppressHydrationWarning>Performance Measurement</h2>
        <p className="type-subtitle text-zinc-500">
          Success is evaluated strictly through commercial and operational metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="p-4 border border-zinc-200 rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group flex flex-col justify-start">
            <div className={`w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0 mb-3 transition-colors duration-300 ${kpi.colorClass}`}>
              {kpi.icon}
            </div>
            <h4 className="type-card-title font-semibold text-zinc-900 mb-0.5 whitespace-pre-line">{kpi.title}</h4>
            <p className="type-overline font-bold text-zinc-400 uppercase tracking-wider mb-2">{kpi.subtitle}</p>
            <p className="type-small text-zinc-600 leading-snug">{kpi.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
