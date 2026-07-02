import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type PhoneCTAProps = {
  /** Label override. Defaults to "Call {number}". */
  label?: string;
  className?: string;
  /** Show the phone glyph. */
  showIcon?: boolean;
};

// The one amber element per section: a tel: link styled as a large button.
export function PhoneCTA({ label, className, showIcon = true }: PhoneCTAProps) {
  return (
    <a
      href={site.phoneHref}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 bg-amber px-7 py-4 text-base font-bold text-navy transition-colors hover:bg-amber-hover",
        className,
      )}
    >
      {showIcon && <Phone className="h-5 w-5" strokeWidth={2.5} aria-hidden />}
      {label ?? `Call ${site.phoneDisplay}`}
    </a>
  );
}
