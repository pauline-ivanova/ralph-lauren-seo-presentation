import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6 h-full px-4">
      <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.1] max-w-5xl" suppressHydrationWarning>
        Strategic Growth for <span className="text-[#EE7B94]">Boux Avenue UK</span>
      </h1>
      
      <p className="text-lg md:text-xl lg:text-2xl text-zinc-500 max-w-3xl font-light leading-relaxed">
        An analytical roadmap focusing on technical excellence, category expansion, and localised demand capture across the UK lingerie and nightwear market.
      </p>

      <div className="flex items-center gap-4 pt-6">
        <a href="#core-focus" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors">
          View Strategy
          <ArrowRight className="w-4 h-4" />
        </a>
        <a href="https://www.linkedin.com/in/polina-a-ivanova/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-900 border border-zinc-200 font-medium hover:bg-zinc-50 transition-colors shadow-sm">
          Polina Ivanova
        </a>
      </div>
    </div>
  );
}
