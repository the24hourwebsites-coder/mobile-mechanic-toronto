"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Each photo carries its own intrinsic aspect ratio so nothing is cropped.
type Photo = { src: string; width: number; height: number; alt: string };

type Job = {
  id: string;
  photos: Photo[];
  reviewerName: string;
  rating: number;
  services: string[];
  reviewText: string;
};

const GUANIDINIUM_REVIEW =
  "Unlike many auto repair shops, Mobile Mechanic Toronto was pleasant and professional on the phone and in person. Adrian arrived promptly and replaced the 18 year old Toyota starter in no time. I expected a truck to come but he came in a small Toyota Yaris. That's efficiency! You can continue to work at your office or relax at home while he fixes your car, and at a good price. How cool is that?";

// Real jobs + verbatim Google reviews. Photos are customer-supplied review images.
const jobs: Job[] = [
  {
    id: "evo",
    photos: [
      {
        src: "/images/review-evo.webp",
        width: 400,
        height: 533,
        alt: "A white Mitsubishi Lancer Evo up on a jack with the hood open in a Toronto laneway",
      },
    ],
    reviewerName: "Ryan O'Shea",
    rating: 5,
    services: ["Brake repair"],
    reviewText:
      "Adrian was an absolute life saver. My hardline for my brake was absolutely destroyed and as a result I couldn't drive anywhere. Adrian came in on a Sunday, assessed the issue and came back the next day with the parts to fix it. Back on the road now with no hassle for a very fair price! Couldn't ask for a better experience!",
  },
  {
    id: "guanidinium",
    // Standing-mechanic shot is the main/featured photo; the Yaris is second.
    photos: [
      {
        src: "/images/review-boost.webp",
        width: 400,
        height: 533,
        alt: "A mechanic using a portable battery pack to start a car on a leafy Toronto street",
      },
      {
        src: "/images/review-yaris.webp",
        width: 400,
        height: 225,
        alt: "A red Toyota Yaris parked curbside with tools loaded in the back",
      },
    ],
    reviewerName: "Guanidinium Isothiocynate",
    rating: 5,
    services: ["Starter replacement"],
    reviewText: GUANIDINIUM_REVIEW,
  },
  {
    id: "exhaust",
    photos: [
      {
        src: "/images/review-exhaust.webp",
        width: 400,
        height: 225,
        alt: "The underside exhaust and catalytic converter of a car on wet pavement",
      },
    ],
    reviewerName: "Susan Ballerini",
    rating: 5,
    services: ["Catalytic converter", "Emergency repair"],
    reviewText:
      "The catalytic converter of my car broke as I was driving my son back home from school on a rainy day. I didn't think it was safe to drive far, so I called a number of places in my area…all closed, just about to close, or unable to help. Thankfully I found Adrian's number on Google and he literally saved me. He answered the phone immediately, gave me a quote using a picture I sent him and an accurate time of arrival, patched the part right in my driveway at 9:30 pm while my son was sleeping. He is a reliable, professional, transparent and very honest technician. He even took the time to explain to me what exactly was broken and the way to properly fix it in a cost efficient way. I was very impressed with the service, and I already recommended them to all my friends!",
  },
  {
    id: "rotor",
    photos: [
      {
        src: "/images/review-rotor.webp",
        width: 400,
        height: 856,
        alt: "A worn brake rotor and caliper exposed underneath a car",
      },
    ],
    reviewerName: "Steven Kokkinias",
    rating: 5,
    services: ["Brake service & repair", "Tires"],
    reviewText:
      "Adrian is a hero! He saved my life and tons of money! Adrian please stay healthy and safe, we need you!!",
  },
  {
    id: "wheel",
    photos: [
      {
        src: "/images/review-wheel.webp",
        width: 400,
        height: 661,
        alt: "A mechanic torquing a wheel with an impact wrench in a downtown parking garage",
      },
    ],
    reviewerName: "SandF Manager",
    rating: 5,
    services: [],
    reviewText:
      "George's service was impeccable on EVERY level: friendly, knowledgeable, highly competent, fast, clean, punctual and professional. My car was on a 5th floor garage right downtown and George got there exactly when he said he would and got things fixed and cleaned up in under 30 minutes, while answering all of my questions about maintenance, even gave me a whole bunch of pointers and tips. I would definitely hire his service again and recommend him to all of my family and friends.",
  },
  {
    id: "pathfinder",
    photos: [
      {
        src: "/images/review-pathfinder.webp",
        width: 400,
        height: 300,
        alt: "A white SUV being serviced four levels down in a condo parking garage",
      },
    ],
    reviewerName: "John Wade",
    rating: 5,
    services: ["Auto engine diagnostic", "Electrical repair"],
    reviewText:
      "Adrian is a true hero! I've relied on him twice to get me out of a tight situation! We live in a condo and our jeep was parked 4 levels under ground (P4) and it wouldn't start or turnover. Any garage I called told me to get it to them, and any tow company I called told me they couldn't get a tow truck in to pull the jeep out. Adrian was able to drive down, diagnose the problem and replace my starter motor then and there. So friendly, professional and efficient. He's now my go-to mechanic whenever I need something checked.",
  },
];

function Stars({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "lg";
}) {
  const cls = size === "lg" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span className="flex gap-0.5 text-amber" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={cn(cls, i < rating ? "fill-current" : "text-gray-300")}
        />
      ))}
    </span>
  );
}

// A masonry tile. If a review has more than one photo, arrows flip through
// them in place (the featured photo — index 0 — shows first).
function GalleryTile({ job, onOpen }: { job: Job; onOpen: () => void }) {
  const [index, setIndex] = useState(0);
  const photo = job.photos[index];
  const multi = job.photos.length > 1;
  const featured = job.photos[0];

  const step = (dir: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + dir + job.photos.length) % job.photos.length);
  };

  return (
    <div
      className={cn(
        "group relative mb-3 break-inside-avoid overflow-hidden border border-gray-200 sm:mb-4",
        // Multi-photo tiles keep a fixed height (the featured photo's ratio) so
        // flipping is smooth; other photos are letterboxed over navy, no crop.
        multi && "bg-navy",
      )}
      style={
        multi
          ? { aspectRatio: `${featured.width} / ${featured.height}` }
          : undefined
      }
    >
      {multi ? (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          loading="eager"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="eager"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      {/* Full-tile button opens the review (kept a sibling of the arrows so
          there's no invalid nested-button markup). */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Read the review from ${job.reviewerName}`}
        className="absolute inset-0 z-10"
      />

      {multi && (
        <>
          <button
            type="button"
            onClick={step(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-white/85 text-navy transition-colors hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={step(1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-white/85 text-navy transition-colors hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="pointer-events-none absolute left-2 top-2 z-20 bg-navy/70 px-2 py-0.5 text-xs font-semibold text-white">
            {index + 1} / {job.photos.length}
          </span>
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent p-3 sm:p-4">
        <Stars rating={job.rating} />
        <p className="mt-1.5 truncate text-sm font-semibold text-white">
          {job.reviewerName}
        </p>
        <p className="text-xs text-white/70">Read the review →</p>
      </div>
    </div>
  );
}

export function ReviewsGallery() {
  const [selected, setSelected] = useState<Job | null>(null);

  // Close on Escape; lock body scroll while the modal is open.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const modalPhoto = selected?.photos[0];

  return (
    <section className="bg-mist py-14 md:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2 className="font-display text-4xl font-black tracking-tight text-navy md:text-5xl">
          See the work.
        </h2>
        <p className="mt-4 max-w-md text-lg text-ink/70">
          Real cars, real driveways and parking garages across Toronto. Tap a
          photo to read the review.
        </p>

        {/* Masonry: each photo keeps its true aspect ratio — nothing is cropped. */}
        <div className="mt-10 gap-3 sm:gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
          {jobs.map((job) => (
            <GalleryTile
              key={job.id}
              job={job}
              onOpen={() => setSelected(job)}
            />
          ))}
        </div>
      </div>

      {/* Review modal */}
      {selected && modalPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Review from ${selected.reviewerName}`}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-gray-200 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <Image
                src={modalPhoto.src}
                alt={modalPhoto.alt}
                width={modalPhoto.width}
                height={modalPhoto.height}
                sizes="(max-width: 768px) 100vw, 640px"
                className="h-auto w-full"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-white/90 text-navy transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <Stars rating={selected.rating} size="lg" />
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-navy">
                {selected.reviewerName}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/80">
                {selected.reviewText}
              </p>
              {selected.services.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.services.map((service) => (
                    <span
                      key={service}
                      className="border border-gray-200 bg-mist px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
