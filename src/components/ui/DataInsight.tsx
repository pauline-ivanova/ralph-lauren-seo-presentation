import { Lightbulb } from "lucide-react";

export function DataInsight({ insight, className = "", layout = "row" }: { insight: string; className?: string; layout?: "row" | "col" }) {
  return (
    <div className={`flex ${layout === 'row' ? 'flex-col md:flex-row items-start md:items-center' : 'flex-col items-start'} gap-3 p-3 md:p-4 bg-white border border-zinc-200 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-zinc-300 w-full relative overflow-hidden group ${className}`}>
      {/* Subtle accent line at the top */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#EE7B94] to-[#EE7B94]/60 opacity-90" />
      
      <div className="w-10 h-10 rounded-2xl bg-[#EE7B94]/10 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#EE7B94]/20">
        <Lightbulb className="w-5 h-5 text-[#EE7B94]" />
      </div>
      <div className="flex flex-col justify-center flex-1 min-w-0">
        <span className="type-overline font-bold text-zinc-500 uppercase tracking-wider mb-1">Strategic Takeaway</span>
        <span className="type-body text-zinc-500 leading-snug">{insight}</span>
      </div>
    </div>
  );
}
