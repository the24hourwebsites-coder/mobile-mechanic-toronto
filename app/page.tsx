import { Hero } from "@/components/sections/hero";
import { Testimonials } from "@/components/sections/testimonials";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ReviewsGallery } from "@/components/sections/reviews-gallery";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ServiceArea } from "@/components/sections/service-area";
import { localBusinessSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      {/* LocalBusiness structured data for SEO / rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <Hero />
      <Testimonials />
      <HowItWorks />
      <ReviewsGallery />
      <Services />
      <WhyChooseUs />
      <ServiceArea />
      <ContactCTA />
    </>
  );
}
