import { Star, Check } from "lucide-react";
import { PhoneCTA } from "@/components/ui/phone-cta";
import { TextCTA } from "@/components/ui/text-cta";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
        {/* Left: the pitch */}
        <div>
          <p className="eyebrow text-white/50">
            Toronto, ON · Mobile Auto Repair
          </p>
          <h1 className="mt-5 text-balance font-display text-[2.5rem] font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Toronto&apos;s mobile mechanic. We come to you.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            No shop. No tow truck. We fix your car in your driveway, your
            parking spot, or wherever it broke down, usually the same day.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PhoneCTA className="w-full sm:w-auto" />
            <TextCTA className="w-full sm:w-auto" tone="onDark" />
          </div>

          <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
            <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
            Available 24/7 · Call or text {site.phoneDisplay}
          </p>
          <a
            href={site.smsUrgentHref}
            className="mt-3 block w-fit text-sm font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:decoration-white"
          >
            Broke down right now? Text us your location →
          </a>
        </div>

        {/* Right: real trust signal, the rating */}
        <div className="border border-white/15 bg-white/[0.03] p-8">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl font-black text-white">
              {site.rating}
            </span>
            <div>
              <div className="flex gap-0.5 text-amber">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-white/60 underline decoration-white/20 underline-offset-2 hover:text-white/90"
              >
                {site.reviewCountDisplay} Google reviews
              </a>
            </div>
          </div>
          <div className="my-6 h-px bg-white/10" />
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-white/40"
                strokeWidth={2.5}
                aria-hidden
              />{" "}
              No shop markup. You pay for the fix, not the overhead.
            </li>
            <li className="flex gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-white/40"
                strokeWidth={2.5}
                aria-hidden
              />{" "}
              Same-day service across Toronto &amp; the GTA.
            </li>
            <li className="flex gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-white/40"
                strokeWidth={2.5}
                aria-hidden
              />{" "}
              Honest diagnosis before any work starts.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
