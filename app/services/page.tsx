import type { Metadata } from "next";
import Link from "next/link";
import { serviceCategories } from "@/lib/services";
import { PhoneCTA } from "@/components/ui/phone-cta";
import { TextCTA } from "@/components/ui/text-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Everything we fix: diagnostics, brakes, batteries, oil changes, electrical, tires and more, all done at your location across Toronto and the GTA.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-content px-5 py-16 sm:px-8 md:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/60 transition-colors hover:text-white"
          >
            ← Back to home
          </Link>
          <p className="eyebrow mt-6 text-white/40">What we do</p>
          <h1 className="mt-4 font-display text-5xl font-black tracking-tight md:text-6xl">
            Services.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/70">
            If it&apos;s something we can do at your location, we&apos;ll come to
            you and do it. Here&apos;s the full list. If what you need
            isn&apos;t here, just call and ask.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <div className="space-y-16">
            {serviceCategories.map((category) => (
              <div
                key={category.slug}
                className="grid gap-8 md:grid-cols-[minmax(220px,1fr)_2.4fr] md:gap-12"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
                    {category.title}
                  </h2>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  {category.services.map((service) => (
                    <div key={service.name}>
                      <h3 className="font-semibold text-navy">
                        {service.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                        {service.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-mist py-14 md:py-20">
        <div className="mx-auto max-w-content px-5 text-center sm:px-8">
          <h2 className="font-display text-3xl font-black tracking-tight text-navy md:text-4xl">
            Need one of these? Call or text.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ink/70">
            Tell us what&apos;s going on and where the car is. We&apos;ll give
            you a straight answer and a fair price, usually the same day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PhoneCTA />
            <TextCTA tone="onLight" />
          </div>
          <p className="mt-5 text-sm text-ink/60">{site.hours}</p>
        </div>
      </section>
    </>
  );
}
