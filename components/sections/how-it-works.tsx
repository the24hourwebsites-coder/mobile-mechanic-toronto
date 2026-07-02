const steps = [
  {
    title: "You call or text.",
    body: "Tell us what the car's doing and where it's parked. We'll usually have a good idea what's going on before we even arrive.",
  },
  {
    title: "We come to you.",
    body: "Driveway, office lot, or the side of the road. We show up when we say we will, with the tools and common parts already on hand.",
  },
  {
    title: "It gets fixed.",
    body: "You hear what's wrong and what it costs before we start. Most jobs are done right there, the same day.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-navy text-white py-14 md:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">
          How it works.
        </h2>
        <p className="mt-4 max-w-md text-white/60">
          No shop to drive to, no waiting room. Three steps and you&apos;re back
          on the road.
        </p>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-white/15 pt-6 md:pt-8"
            >
              <span className="font-display text-5xl font-black text-white/20">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-white/65">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
