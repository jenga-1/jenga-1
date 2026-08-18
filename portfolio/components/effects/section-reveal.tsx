"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Direction = "up" | "left" | "right";

type SectionRevealProps = {
  children: ReactNode;
  direction?: Direction;
};

const DIRECTIONS = {
  up: {
    x: 0,
    y: 35,
  },

  left: {
    x: -35,
    y: 18,
  },

  right: {
    x: 35,
    y: 18,
  },
} as const;

export function SectionReveal({
  children,
  direction = "up",
}: SectionRevealProps) {
  const element = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!element.current) {
        return;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        return;
      }

      const initial = DIRECTIONS[direction];

      gsap.fromTo(
        element.current,
        {
          autoAlpha: 0,
          x: initial.x,
          y: initial.y,
          scale: 0.985,
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,

          duration: 0.85,

          ease: "power3.out",

          scrollTrigger: {
            trigger: element.current,

            start: "top 90%",

            once: true,
          },
        },
      );
    },
    {
      scope: element,

      dependencies: [direction],
    },
  );

  return (
    <div
      ref={element}
      className="
      h-full
      min-w-0
      w-full
      max-w-full
    "
    >
      {children}
    </div>
  );
}
