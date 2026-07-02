import { MapEmbed } from "@/components/ui/map-embed";
import { site } from "@/lib/site";

export function ServiceArea() {
  return (
    <section className="bg-white py-14 md:py-24">
      <div className="mx-auto grid max-w-content gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight text-navy md:text-5xl">
            Where we work.
          </h2>
          <p className="mt-5 max-w-md text-lg text-ink/70">
            Serving Toronto &amp; the Greater Toronto Area. Wherever your car
            is, we come to you.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-2 text-sm text-ink/70">
            {site.serviceAreas.map((area, i) => (
              <li key={area} className="flex items-center gap-2">
                {i > 0 && (
                  <span className="text-ink/25" aria-hidden>
                    ·
                  </span>
                )}
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <MapEmbed />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Toronto%2C+Ontario"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:text-navy-hover"
            >
              Open in Google Maps →
            </a>
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-ink/40 hover:text-ink/60"
            >
              © OpenStreetMap
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
