import { cn } from "@/lib/utils";

type UrlLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "inline" | "block";
  monospace?: boolean;
  className?: string;
};

export function UrlLink({
  href,
  children,
  variant = "inline",
  monospace = true,
  className,
}: UrlLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        monospace && (variant === "inline" ? "type-code-inline" : "type-code"),
        "url-link text-[#041E3A]/80 hover:text-[#041E3A]",
        className,
      )}
    >
      {children}
    </a>
  );
}
