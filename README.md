# Mobile Mechanic Toronto

Marketing site for a mobile auto-repair business serving Toronto and the GTA. Lead generation only — no e-commerce, no accounts, no form. Every call to action is a `tel:` or `sms:` link to **(416) 670-4537**.

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS v3**
- **lucide-react** for icons, **motion** for the testimonials marquee
- No backend — the map is a keyless OpenStreetMap embed, reviews are static real data

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
/app                    Routes: / (home), /services, /contact
/components/layout      Navbar, Footer, mobile sticky Call/Text bar
/components/sections    Page sections (Hero, Testimonials, Services, ...)
/components/ui          Reusable primitives (PhoneCTA, TextCTA, map embed, ...)
/lib/site.ts            Business facts — single source of truth (phone, hours, URLs)
/lib/services.ts        Grouped service list (services section + /services page)
/lib/schema.ts          LocalBusiness JSON-LD structured data
/public/images          Logo + real customer review photos
```

## Before launch

- [ ] Set the real domain in `lib/site.ts` (`url`) — currently a placeholder, feeds SEO schema/OG tags
- [ ] Confirm business hours are accurate (`lib/site.ts`, currently 24/7)
- [ ] Swap `googleReviewsUrl` / the "Open in Google Maps" link in `components/sections/service-area.tsx` for the real Google Business listing link
- [ ] Add a favicon and Open Graph share image (currently the default Next.js icon, no OG image)
- [ ] Consider call/text click tracking — nothing currently measures conversions

## Deploy

Push to `main`, then import the repo on [Vercel](https://vercel.com/new) — zero config needed for Next.js.
