"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { DataInsight } from "@/components/ui/DataInsight";

const data = [
  { name: "Branded", value: 50.9 },
  { name: "Non-Branded", value: 49.1 },
];
const COLORS = ["#18181b", "#EE7B94"];

export function Foundation() {
  return (
    <div className="space-y-3">
      <div>
        <SectionBadge section="Part 1" title="Context & Philosophy" />
        <h2 className="type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Current UK Baseline</h2>
        <p className="mt-2 type-subtitle text-zinc-500 max-w-2xl">
          With a strong organic footprint already in place, our focus shifts from building authority to maximising its commercial impact.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Data Blocks */}
        <div className="lg:col-span-7 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 border border-zinc-200 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
              <div className="type-small text-zinc-500 mb-1">Authority Score</div>
              <div className="type-stat font-bold text-zinc-900">55</div>
            </div>
            <div className="p-3 border border-zinc-200 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
              <div className="type-small text-zinc-500 mb-1">Organic Traffic (UK)</div>
              <div className="type-stat font-bold text-zinc-900">665.9K</div>
            </div>
            <div className="p-3 border border-zinc-200 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
              <div className="type-small text-zinc-500 mb-1">Backlinks</div>
              <div className="type-stat font-bold text-zinc-900">82.9K</div>
            </div>
            <div className="p-3 border border-zinc-200 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-center">
              <div className="type-small text-zinc-500 mb-1">Ref. Domains</div>
              <div className="type-stat font-bold text-zinc-900">4K</div>
            </div>
            <div className="col-span-2 p-3 border border-zinc-200 rounded-2xl bg-white shadow-sm flex flex-row items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="shrink-0 size-[88px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={26}
                      outerRadius={40}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e4e4e7', boxShadow: 'none' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-2 pl-3 border-l border-zinc-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-900" />
                  <span className="type-body font-medium text-zinc-700">Branded (50.9%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EE7B94]" />
                  <span className="type-body font-medium text-zinc-700">Non-Branded (49.1%)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="type-overline text-zinc-400 px-2 whitespace-nowrap -mt-1">
            *Data Source: Semrush
          </div>
        </div>

        {/* Right: Takeaway */}
        <div className="lg:col-span-5 flex">
          <DataInsight 
            insight="With 82.9K backlinks and an Authority Score of 55, the foundation is solid for a specialist lingerie retailer. A near-even 49.1% non-branded share — including strong visibility for terms such as 'lingerie' — means the priority shifts from building awareness to converting existing organic visibility into revenue." 
            layout="col"
            className="h-full justify-center"
          />
        </div>
      </div>
    </div>
  );
}
