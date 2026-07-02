import { PhoneCTA } from "@/components/ui/phone-cta";
import { TextCTA } from "@/components/ui/text-cta";
import { site } from "@/lib/site";

// Primary conversion moment: call or text. No form.
export function ContactCTA() {
  return (
    <section id="contact-cta" className="scroll-mt-header bg-mist py-14 md:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight text-navy md:text-5xl">
              We pick up, day or night.
            </h2>
            <p className="mt-5 max-w-md text-lg text-ink/70">
              Tell us what the car&apos;s doing and where it&apos;s parked.
              You&apos;ll get a straight answer and a fair price, usually same
              day. Wherever you are in the GTA, we come to you.
            </p>
          </div>

          <div className="border border-gray-200 bg-white p-8">
            <p className="eyebrow text-ink/50">Call or text anytime</p>
            <a
              href={site.phoneHref}
              className="mt-3 block font-display text-4xl font-black tracking-tight text-navy hover:text-navy-hover sm:text-5xl"
            >
              {site.phoneDisplay}
            </a>
            <p className="mt-2 text-sm text-ink/60">{site.hours}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PhoneCTA className="w-full sm:flex-1" />
              <TextCTA className="w-full sm:flex-1" tone="onLight" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
