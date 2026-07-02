import { site } from "./site";

// LocalBusiness structured data. Injected as JSON-LD on the homepage.
// Validate at https://search.google.com/test/rich-results after deploy.
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  telephone: "+14166704537",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "City", name: "Toronto" },
    { "@type": "City", name: "North York" },
    { "@type": "City", name: "Scarborough" },
    { "@type": "City", name: "Etobicoke" },
    { "@type": "City", name: "Mississauga" },
    { "@type": "City", name: "Brampton" },
    { "@type": "City", name: "Vaughan" },
    { "@type": "City", name: "Markham" },
  ],
  serviceType: "Mobile Auto Repair",
  priceRange: "$$",
  // 24/7. Client to confirm before launch.
  openingHours: "Mo-Su 00:00-23:59",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    reviewCount: site.reviewCount,
  },
};
