import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 md:py-16">
        {/* Brand + tagline */}
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight">
            Mobile Mechanic Toronto
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
            Your car broke down. We come to you and fix it, anywhere in Toronto
            and the GTA.
          </p>
        </div>

        {/* Quick links */}
        <div className="md:justify-self-center">
          <p className="eyebrow text-white/40">Site</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/services" className="text-white/80 hover:text-amber">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-white/80 hover:text-amber">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact: phone only */}
        <div className="md:justify-self-end">
          <p className="eyebrow text-white/40">Call anytime</p>
          <a
            href={site.phoneHref}
            className="mt-4 block font-display text-2xl font-extrabold text-amber hover:text-amber-hover"
          >
            {site.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-white/60">{site.hours}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-content px-5 py-6 text-xs text-white/40 sm:px-8">
          © {year} {site.name}. Serving Toronto &amp; the Greater Toronto Area.
        </div>
      </div>
    </footer>
  );
}
