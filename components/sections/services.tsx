import Link from "next/link";
import { serviceCategories } from "@/lib/services";

// Menu-style: category name large on the left, services listed on the right.
// Deliberately not a 30-card grid.
export function Services() {
  return (
    <section id="services" className="scroll-mt-header bg-white py-14 md:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight text-navy md:text-5xl">
              Services.
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:text-navy-hover"
          >
            See every service →
          </Link>
        </div>

        <div className="mt-12 border-t border-gray-200">
          {serviceCategories.map((category) => (
            <div
              key={category.slug}
              className="grid gap-4 border-b border-gray-200 py-8 md:grid-cols-[minmax(200px,1fr)_2.2fr] md:gap-10"
            >
              <h3 className="font-display text-2xl font-bold tracking-tight text-navy">
                {category.title}
              </h3>
              <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {category.services.map((service) => (
                  <li key={service.name}>
                    <p className="font-semibold text-navy">{service.name}</p>
                    <p className="mt-0.5 text-sm leading-snug text-ink/60">
                      {service.blurb}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
