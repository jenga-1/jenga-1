"use client";

import { useRef, type ReactNode } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type AmbientMotionProps = {
  children: ReactNode;
};

export function AmbientMotion({
  children,
}: AmbientMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

      if (reduceMotion) {
        return;
      }

      /*
       * Extremely slow ambient movement.
       */

      gsap.to(
        '[data-ambient-orb="purple"]',
        {
          x: 90,
          y: 60,

          duration: 18,

          repeat: -1,
          yoyo: true,

          ease: "sine.inOut",
        },
      );

      gsap.to(
        '[data-ambient-orb="cyan"]',
        {
          x: -80,
          y: -50,

          duration: 22,

          repeat: -1,
          yoyo: true,

          ease: "sine.inOut",
        },
      );

      gsap.to(
        '[data-ambient-orb="pink"]',
        {
          x: 60,
          y: -35,

          duration: 26,

          repeat: -1,
          yoyo: true,

          ease: "sine.inOut",
        },
      );
    },
    {
      scope,
    },
  );

  return (
    <div
      ref={scope}
      className="contents"
    >
      {children}
    </div>
  );
}