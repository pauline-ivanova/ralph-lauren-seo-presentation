import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SlideFrameProps = {
  overline?: string;
  title?: string;
  subtitle?: string;
  sources?: string;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
};

export function SlideFrame({
  overline,
  title,
  subtitle,
  sources,
  children,
  className,
  headerClassName,
}: SlideFrameProps) {
  return (
    <div className={cn("w-full space-y-10 md:space-y-12", className)}>
      {(overline || title || subtitle) && (
        <header className={cn("space-y-3 max-w-3xl", headerClassName)}>
          {overline && (
            <p className="type-overline text-[#C5A059]">
              {overline}
            </p>
          )}
          {title && (
            <h2 className="type-title font-serif text-[#041E3A] leading-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="type-subtitle text-[#041E3A]/60 font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </header>
      )}
      {children}
      {sources && (
        <footer className="pt-4 border-t border-[#041E3A]/8">
          <p className="type-small text-[#041E3A]/40 leading-relaxed">
            <span className="uppercase tracking-[0.15em] text-[10px] font-medium text-[#041E3A]/35 mr-2">
              Sources
            </span>
            {sources}
          </p>
        </footer>
      )}
    </div>
  );
}
