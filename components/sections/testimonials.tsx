import {
  TestimonialsColumn,
  type Testimonial,
} from "@/components/ui/testimonials-columns-1";
import { site } from "@/lib/site";

// Real Google reviews (4.8 stars), verbatim. Do not alter the text.
const testimonials: Testimonial[] = [
  {
    text: "Adrian was a lifesaver!! My car needed a new battery and he was able to come out and switch it over for me so quickly and confidently. He was very knowledgeable and personable!",
    name: "Laura Bryans",
  },
  {
    text: "Excellent service, highly recommend. Adrian was quick to respond, clearly communicated what the issues were, and options to resolve. He was able to provide an oil change and rear brake pad replacement all within the same day.",
    name: "Tom Benitez-Ek",
  },
  {
    text: "Adrian was an absolute life saver. My hardline for my brake was absolutely destroyed and as a result I couldn't drive anywhere. Adrian came in on a Sunday, assessed the issue and came back the next day with the parts to fix it. Back on the road now with no hassle for a very fair price! Couldn't ask for a better experience!",
    name: "Ryan O'Shea",
  },
  {
    text: "We broke down at the Eaton Center and Adrian was the answer to our prayers! Showed up within 45 minutes and is honestly one of the friendliest people I've met in the GTA. Had us on the road in no time. 100% recommend",
    name: "Lindsay Lavallee",
  },
  {
    text: "Great experience, had my brakes and rotors done. Adrian showed up on time, great personality and finished the job clean and quick. All at a great price.",
    name: "Chris Mavroutsikos",
  },
  {
    text: "Had a leaking coolant and Adrian came by the house and fixed it same day. He was quick and professional. I will definitely call him again.",
    name: "Jason Rockburn",
  },
  {
    text: "Adrian was amazing!! He came out to assess my car the day I called him and was back the next day with the part to get me going again. I will definitely be calling him again if I need a mechanic!",
    name: "Krista Shaw",
  },
  {
    text: "Adrian was quick, professional, and friendly. Called me with updates and replaced my battery + alternator. Highly recommend!!",
    name: "David MacPherson",
  },
  {
    text: "I had these guys come and do a pre-purchase vehicle inspection. They found a show-stopping flaw on the car I was considering and saved me $1000s in vehicle repairs that I would have had to pay for should I have purchased the vehicle",
    name: "Robert Fraser",
  },
  {
    text: "Great experience!!! Came in, did an inspection on the car and broke it down to me clearly and what would need to be done to fix it. Anyone who needs a pre-purchase inspection I 100% recommend him",
    name: "Dryden Swai",
  },
  {
    text: "I had a good experience with Adrian. My car's parking brakes had an issue. He came the same day promptly to diagnose and fix the issue.",
    name: "Saud Mohammad",
  },
  {
    text: "Big shoutout to Adrian for helping us swap out the rotors and brake pads on our car. He was super friendly and made the whole ordeal way easier than expected. Thanks again!",
    name: "Michelle Rogers-Singh",
  },
];

const firstColumn = testimonials.slice(0, 4);
const secondColumn = testimonials.slice(4, 8);
const thirdColumn = testimonials.slice(8, 12);

export function Testimonials() {
  return (
    <section className="bg-mist py-14 md:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2 className="font-display text-4xl font-black tracking-tight text-navy md:text-5xl">
          Don&apos;t take our word for it.
        </h2>
        <p className="mt-3 text-lg text-ink/70">
          {site.rating} stars across{" "}
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline decoration-amber decoration-2 underline-offset-2 hover:text-navy-hover"
          >
            {site.reviewCountDisplay} Google reviews
          </a>
          .
        </p>

        <div className="mt-12 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
          <TestimonialsColumn testimonials={firstColumn} duration={19} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={24}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={21}
          />
        </div>
      </div>
    </section>
  );
}
