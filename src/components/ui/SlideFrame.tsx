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
  subtitleClassName?: string;
};

export function SlideFrame({
  overline,
  title,
  subtitle,
  sources,
  children,
  className,
  headerClassName,
  subtitleClassName,
}: SlideFrameProps) {
  return (
    <div className={cn("w-full space-y-5 md:space-y-6", className)}>
      {(overline || title || subtitle) && (
        <header className={cn("space-y-2 max-w-3xl", headerClassName)}>
          {overline && (
            <p className="type-overline text-[#C5A059] tracking-widest uppercase">
              {overline}
            </p>
          )}
          {title && (
            <h2 className="type-title font-serif font-bold text-[#041E3A] leading-tight tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={cn("type-subtitle text-[#041E3A]/80 font-normal leading-snug", subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </header>
      )}
      {children}
      {sources && (
        <footer className="pt-4 border-t border-[#041E3A]/8">
          <p className="type-small text-[#041E3A]/40 leading-relaxed">
            <span className="type-overline font-medium text-[#041E3A]/35 mr-2">
              Sources
            </span>
            {sources}
          </p>
        </footer>
      )}
    </div>
  );
}
