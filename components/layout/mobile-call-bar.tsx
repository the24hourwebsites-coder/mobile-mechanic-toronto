import { Phone, MessageSquare } from "lucide-react";
import { site } from "@/lib/site";

// Fixed bottom bar on mobile only: Call (amber) and Text (navy), same number.
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex md:hidden">
      <a
        href={site.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 bg-amber py-4 text-base font-bold text-navy"
      >
        <Phone className="h-5 w-5" strokeWidth={2.5} aria-hidden />
        Call
      </a>
      <a
        href={site.smsHref}
        className="flex flex-1 items-center justify-center gap-2 bg-navy py-4 text-base font-bold text-white"
      >
        <MessageSquare className="h-5 w-5" strokeWidth={2.5} aria-hidden />
        Text
      </a>
    </div>
  );
}
