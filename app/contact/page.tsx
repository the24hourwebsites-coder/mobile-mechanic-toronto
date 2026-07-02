import type { Metadata } from "next";
import { PhoneCTA } from "@/components/ui/phone-cta";
import { TextCTA } from "@/components/ui/text-cta";
import { ServiceArea } from "@/components/sections/service-area";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call or text Mobile Mechanic Toronto at (416) 670-4537, available 24/7. Serving Toronto and the Greater Toronto Area.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-white/40">Get in touch</p>
            <h1 className="mt-4 font-display text-5xl font-black tracking-tight md:text-6xl">
              Call or text.
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/70">
              Phone is the fastest way to reach us, day or night. Tell us
              what&apos;s going on and where the car is, and we&apos;ll take it
              from there.
            </p>
          </div>

          <div className="border border-white/15 bg-white/[0.03] p-8">
            <p className="eyebrow text-white/40">Call or text anytime</p>
            <a
              href={site.phoneHref}
              className="mt-3 block font-display text-4xl font-black tracking-tight text-amber hover:text-amber-hover sm:text-5xl"
            >
              {site.phoneDisplay}
            </a>
            <p className="mt-3 text-white/60">{site.hours}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PhoneCTA className="w-full sm:flex-1" />
              <TextCTA className="w-full sm:flex-1" tone="onDark" />
            </div>

            <div className="my-6 h-px bg-white/10" />
            <p className="text-sm text-white/70">
              Serving Toronto &amp; the Greater Toronto Area. Wherever your car
              is, we come to you.
            </p>
          </div>
        </div>
      </section>

      <ServiceArea />
    </>
  );
}
