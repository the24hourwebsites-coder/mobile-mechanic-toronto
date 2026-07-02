"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const links = [
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow",
        scrolled ? "shadow-sm" : "border-b border-gray-100",
      )}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-content items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${site.name}, home`}
        >
          <Image
            src="/images/logo.webp"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="font-display text-lg font-extrabold leading-none tracking-tight text-navy sm:text-xl">
            Mobile Mechanic Toronto
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors",
                  active ? "text-navy" : "text-ink hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 bg-amber px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-amber-hover"
          >
            <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Call {site.phoneDisplay}
          </a>
        </div>

        {/* Mobile toggle: plain stack icon, no label */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-navy md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-100 bg-white md:hidden">
          <div className="mx-auto flex max-w-content flex-col px-5 py-4 sm:px-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3 text-base font-semibold",
                  pathname === link.href ? "text-navy" : "text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 bg-amber px-5 py-3 text-base font-bold text-navy"
            >
              <Phone className="h-5 w-5" strokeWidth={2.5} aria-hidden />
              Call {site.phoneDisplay}
            </a>
            <a
              href={site.smsHref}
              className="mt-2 flex items-center justify-center gap-2 border border-navy/20 px-5 py-3 text-base font-bold text-navy"
            >
              <MessageSquare className="h-5 w-5" strokeWidth={2.5} aria-hidden />
              Text us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
