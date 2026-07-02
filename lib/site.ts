// Single source of truth for business facts. Update these before launch.
export const site = {
  name: "Mobile Mechanic Toronto",
  // Display + tel: + sms: forms of the one and only contact method.
  phoneDisplay: "(416) 670-4537",
  phoneHref: "tel:+14166704537",
  // `?&body=` is the cross-platform form that prefills on both iOS and Android.
  smsHref: "sms:+14166704537?&body=Hi, I need a mobile mechanic in Toronto. My car is a ",
  // Urgent path for a stranded driver — prompts for their location.
  smsUrgentHref:
    "sms:+14166704537?&body=I've broken down and need help now. My location is: ",
  // Phone-only business. No email and no form anywhere on the site.
  hours: "Available 24/7 · Call or text anytime",
  rating: "4.8",
  // Exact count — used only in the structured-data schema (needs a real number).
  // Bump occasionally so the SEO aggregateRating stays roughly current.
  reviewCount: "205",
  // Evergreen display so the visible count never looks stale between updates.
  // Bump to "300+", "400+" etc. as the real total grows.
  reviewCountDisplay: "200+",
  // Google local listing (place viewer). Session/tracking params trimmed for durability.
  googleReviewsUrl:
    "https://www.google.com/search?q=toronto+mobile+mechanic&udm=1#sv=CAwSogIKBmxjbF9wdhI6CgNwdnESM0NnMHZaeTh4TVdadE5UUXhNVFo2SWhVS0QyMXZZbWxzWlNCdFpXTm9ZVzVwWXhBQ0dBTRKFAQoDbHFpEn5DaGQwYjNKdmJuUnZJRzF2WW1sc1pTQnRaV05vWVc1cFkwamVpWUxTeksyQWdBaGFJeEFCRUFJWUFCZ0JHQUlpRjNSdmNtOXVkRzhnYlc5aWFXeGxJRzFsWTJoaGJtbGplZ2RVYjNKdmJuUnZrZ0VLWTJGeVgzSmxjR0ZwY2cSIgoDdGJzEhtscmY6ITJtMSExZTIhMm0xITFlMyEzc0lBRT0SHAoBcRIXdG9yb250byBtb2JpbGUgbWVjaGFuaWMaEmxvY2FsLXBsYWNlLXZpZXdlchgKIMC71KEG",
  // TODO: client to confirm final live domain before launch (used in schema + OG).
  url: "https://mobilemechanicstoronto.ca",
  serviceAreas: [
    "Downtown Toronto",
    "North York",
    "Scarborough",
    "Etobicoke",
    "Mississauga",
    "Brampton",
    "Vaughan",
    "Markham",
  ],
} as const;
