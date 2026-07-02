// Single source of truth for services. Used by:
//  - the homepage Services section (menu-style category rows)
//  - the /services page (expanded descriptions)
//
// `blurb` is the short one-liner (homepage). `detail` is the 2–3 sentence
// description (/services page). Keep copy plain and specific, no buzzwords.

export type Service = {
  name: string;
  blurb: string;
  detail: string;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "diagnostics-inspections",
    title: "Diagnostics & Inspections",
    services: [
      {
        name: "Auto Engine Diagnostic",
        blurb: "We plug in, read the codes, and tell you what's actually wrong.",
        detail:
          "A warning light or a weird noise usually has a specific cause. We run a full diagnostic scan at your location, explain what the codes mean in plain English, and give you an honest read on what needs fixing now versus what can wait.",
      },
      {
        name: "Check Engine Light",
        blurb: "That light doesn't have to mean a tow and a big bill.",
        detail:
          "A check engine light can be anything from a loose gas cap to a failing sensor. We come to you, pull the codes, and pinpoint the real issue before you spend money on parts you don't need.",
      },
      {
        name: "Complete Inspection",
        blurb: "A full once-over so you know where your car stands.",
        detail:
          "A thorough top-to-bottom check of brakes, fluids, belts, tires, battery and more. You get a clear picture of your car's condition and a straight answer on what to prioritize.",
      },
      {
        name: "Pre-Purchase Car Inspection",
        blurb: "Buying used? We inspect it before you hand over cash.",
        detail:
          "We meet you at the seller's location and go over the vehicle before you buy, from mechanical condition to signs of past damage and anything the seller might not be mentioning. It's the cheapest insurance against a bad purchase.",
      },
      {
        name: "Safety Inspections",
        blurb: "Get your car checked over for safety, on your schedule.",
        detail:
          "We inspect the components that keep you safe on the road (brakes, steering, suspension, tires and lights) and tell you exactly what needs attention to pass and stay safe.",
      },
      {
        name: "Car Inspections",
        blurb: "General inspections wherever your car happens to be.",
        detail:
          "Whether it's a quick look before a road trip or a second opinion on a shop's quote, we come to your driveway or parking spot and give you an honest assessment.",
      },
    ],
  },
  {
    slug: "oil-filters",
    title: "Oil & Filters",
    services: [
      {
        name: "Oil Change",
        blurb: "Fresh oil in your driveway, no waiting room.",
        detail:
          "We bring the oil and filter to you and change it right where your car is parked. No appointment desk, no sitting around a shop lobby. Done in the time it takes to have a coffee.",
      },
      {
        name: "Oil Filter Change",
        blurb: "New filter alongside your oil change, done properly.",
        detail:
          "The filter keeps your fresh oil clean. We swap it every oil change so grit and debris don't circulate through your engine.",
      },
      {
        name: "Engine Air Filters",
        blurb: "A clogged air filter chokes your engine, so we swap it fast.",
        detail:
          "A dirty air filter hurts your fuel economy and power. We check it and replace it on the spot when it's due, in a couple of minutes.",
      },
    ],
  },
  {
    slug: "brakes",
    title: "Brakes",
    services: [
      {
        name: "Brake Service & Repair",
        blurb: "Squealing or grinding? We fix brakes where you park.",
        detail:
          "Brakes are not something to put off. We diagnose the noise or the soft pedal, replace what's worn, and make sure you can stop confidently, all without a tow to a shop.",
      },
      {
        name: "Brake Pads",
        blurb: "Worn pads replaced on-site, same day in most cases.",
        detail:
          "We bring the pads and the tools to you and replace them at your home or workplace. You get quality parts and an honest look at your rotors while we're in there.",
      },
      {
        name: "Car Pulls",
        blurb: "Car drifting to one side? We track down why.",
        detail:
          "A pull to the left or right can be brakes, alignment, tires or suspension. We diagnose the actual cause instead of guessing, so you're not paying for the wrong fix.",
      },
      {
        name: "Emergency Repairs",
        blurb: "Brake trouble that can't wait. We come out fast.",
        detail:
          "If your brakes are failing you shouldn't be driving to a shop. Call us and we'll get to you quickly to make it safe again.",
      },
    ],
  },
  {
    slug: "battery-electrical",
    title: "Battery & Electrical",
    services: [
      {
        name: "Battery Replacement",
        blurb: "Dead battery swapped wherever you're stranded.",
        detail:
          "Underground parking, an office lot, your own driveway. We come to you with a new battery and have you started again, usually within the hour.",
      },
      {
        name: "Car Battery",
        blurb: "Testing, boosting, or replacing. Battery sorted.",
        detail:
          "We test whether it's really the battery or something charging-related, then boost or replace it so you're not stuck guessing.",
      },
      {
        name: "Electrical Repair",
        blurb: "Lights, sensors and wiring gremlins, tracked down.",
        detail:
          "Electrical problems are frustrating to chase. We diagnose faults in your car's electrical system (lights, sensors, starting and charging) and fix the root cause.",
      },
      {
        name: "Alternator Replacement",
        blurb: "A bad alternator leaves you stranded, so we replace it on-site.",
        detail:
          "If your alternator isn't charging, your battery will keep dying. We confirm it's the alternator and replace it at your location so you're back on the road.",
      },
      {
        name: "Starter Replacement",
        blurb: "Click but no crank? We replace failing starters.",
        detail:
          "When the starter goes, the engine won't turn over. We diagnose it, replace it where your car sits, and get you started again.",
      },
    ],
  },
  {
    slug: "engine-mechanical",
    title: "Engine & Mechanical",
    services: [
      {
        name: "Engine Clean",
        blurb: "Keep your engine running clean and cool.",
        detail:
          "Built-up grime and deposits make an engine run hotter and dirtier. We clean it up so it runs the way it should.",
      },
      {
        name: "Mechanical Repairs",
        blurb: "General mechanical fixes without the shop trip.",
        detail:
          "From belts and hoses to pumps and mounts, we handle a wide range of mechanical repairs at your location. If it's something we can't do curbside, we'll tell you straight.",
      },
      {
        name: "Transmission Services",
        blurb: "Rough shifting looked at before it gets expensive.",
        detail:
          "Transmission issues get costly fast if ignored. We diagnose the symptoms early and handle the service and repairs that keep it shifting smoothly.",
      },
      {
        name: "System Repair",
        blurb: "Cooling, fuel and other systems diagnosed and fixed.",
        detail:
          "We repair the systems that keep your car running (cooling, fuel, intake and more), finding the actual fault instead of throwing parts at it.",
      },
      {
        name: "Part Repairs",
        blurb: "Worn or broken parts replaced with quality components.",
        detail:
          "When a component fails, we source and fit a proper replacement at your location and make sure everything works before we leave.",
      },
    ],
  },
  {
    slug: "tires-wheels",
    title: "Tires & Wheels",
    services: [
      {
        name: "Tires",
        blurb: "Flats, swaps and replacements handled where you are.",
        detail:
          "We deal with flats, worn tires and seasonal swaps at your home or workplace so you don't have to sit at a tire shop.",
      },
      {
        name: "Tire Rotation",
        blurb: "Rotate your tires to make them last longer.",
        detail:
          "Rotating your tires evens out the wear so they last longer and grip better. We do it on-site as part of routine maintenance.",
      },
    ],
  },
  {
    slug: "routine-general",
    title: "Routine & General",
    services: [
      {
        name: "Routine Maintenance",
        blurb: "Stay ahead of problems with regular upkeep.",
        detail:
          "Small, regular maintenance is what keeps big repair bills away. We handle the scheduled upkeep your car needs, on your timeline, at your place.",
      },
      {
        name: "At Home Vehicle Servicing",
        blurb: "Full servicing done in your own driveway.",
        detail:
          "Skip the drop-off and pickup. We bring the shop to your driveway and service your vehicle while you get on with your day.",
      },
      {
        name: "Mobile Car Servicing",
        blurb: "Servicing that comes to your home or office.",
        detail:
          "We service your car wherever it's parked: your home, your office lot, anywhere in the GTA. Same quality work, none of the hassle.",
      },
      {
        name: "Mobile Car Repair",
        blurb: "Repairs at your location instead of a shop bay.",
        detail:
          "Most repairs don't actually need a shop. We bring the tools and parts to you and fix it where your car sits.",
      },
      {
        name: "Emergency Breakdowns",
        blurb: "Broken down? We come to you, fast.",
        detail:
          "When your car won't go, we'll come to it. We handle roadside and parking-lot breakdowns across Toronto and the GTA and get you moving again.",
      },
    ],
  },
];
