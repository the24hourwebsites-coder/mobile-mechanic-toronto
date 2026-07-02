import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type TextCTAProps = {
  label?: string;
  className?: string;
  /** Outline color adapts to the section background. */
  tone?: "onDark" | "onLight";
  showIcon?: boolean;
};

// Secondary CTA: an sms: link to the same number as the phone button.
export function TextCTA({
  label = "Text us",
  className,
  tone = "onLight",
  showIcon = true,
}: TextCTAProps) {
  return (
    <a
      href={site.smsHref}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 border px-7 py-4 text-base font-bold transition-colors",
        tone === "onDark"
          ? "border-white/25 text-white hover:bg-white/10"
          : "border-navy/20 text-navy hover:bg-navy hover:text-white",
        className,
      )}
    >
      {showIcon && (
        <MessageSquare className="h-5 w-5" strokeWidth={2.5} aria-hidden />
      )}
      {label}
    </a>
  );
}
