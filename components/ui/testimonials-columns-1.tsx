"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export type Testimonial = {
  text: string;
  name: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  // Motion-sensitive users get a static, non-scrolling column.
  const reduce = useReducedMotion();
  return (
    <div className={props.className}>
      <motion.div
        animate={reduce ? undefined : { translateY: "-50%" }}
        transition={
          reduce
            ? undefined
            : {
                duration: props.duration || 10,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
              }
        }
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, name }, i) => (
              <div
                className="w-full max-w-sm border border-gray-200 bg-white p-8 shadow-[0_1px_0_0_rgba(0,0,0,0.03)]"
                key={i}
              >
                <p className="text-[15px] leading-relaxed text-ink">
                  &ldquo;{text}&rdquo;
                </p>
                <p className="mt-5 text-sm font-semibold tracking-tight text-navy">
                  {name}
                </p>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
