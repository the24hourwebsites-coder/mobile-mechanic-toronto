const reasons = [
  {
    title: "We come to you.",
    body: "Home, work, or the side of the road. No tow truck, no sitting in a waiting room while your day disappears.",
  },
  {
    title: "No shop overhead.",
    body: "Shops build rent and front-desk staff into every invoice. We don't carry that, so you're not paying for it.",
  },
  {
    title: "Same-day, most days.",
    body: "Most jobs get handled the day you call. And we're available 24/7 when something breaks at a bad time.",
  },
  {
    title: "Straight answers first.",
    body: "You hear what's actually wrong and what it'll cost before any work starts. No surprise line items.",
  },
  {
    title: "All of Toronto & the GTA.",
    body: "From a condo's P4 parking level downtown to a driveway in the suburbs. Wherever the car is, we cover it.",
  },
  {
    title: "Any make or model.",
    body: "Domestic or import, older or brand new. We've worked on a bit of everything and we'll tell you straight if a job needs a shop.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-navy text-white py-14 md:py-24">
      <div className="mx-auto grid max-w-content gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">
            Why drivers call us instead.
          </h2>
          <p className="mt-5 max-w-md text-white/60">
            A dealership makes you tow it in and wait. We do the opposite. The
            shop comes to your car.
          </p>
        </div>

        <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <h3 className="font-display text-xl font-bold tracking-tight">
                {reason.title}
              </h3>
              <p className="mt-2 leading-relaxed text-white/65">
                {reason.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
