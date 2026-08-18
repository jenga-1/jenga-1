"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { TechItem } from "./tech-item";
import { TECH_ICONS } from "./tech-icons";

type Tech = {
  name: string;
  icon: keyof typeof TECH_ICONS;
  color: string;
};

type TechMarqueeProps = {
  technologies: readonly Tech[];
};

export function TechMarquee({
  technologies,
}: TechMarqueeProps) {
  const scope = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current) {
        return;
      }

      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

      if (reducedMotion) {
        return;
      }

      const tween = gsap.to(track.current, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });

      const container = scope.current;

      if (!container) {
        return;
      }

      const pause = () => tween.pause();
      const resume = () => tween.resume();

      container.addEventListener(
        "pointerenter",
        pause,
      );

      container.addEventListener(
        "pointerleave",
        resume,
      );

      return () => {
        container.removeEventListener(
          "pointerenter",
          pause,
        );

        container.removeEventListener(
          "pointerleave",
          resume,
        );

        tween.kill();
      };
    },
    {
      scope,
    },
  );

  const items = [
    ...technologies,
    ...technologies,
  ];

  return (
    <div
      ref={scope}
      className="
        relative
        overflow-hidden
      "
    >
      {/* fade left */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-y-0
          left-0
          z-20
          w-16
          bg-linear-to-r
          from-surface
          to-transparent
        "
      />

      {/* fade right */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-y-0
          right-0
          z-20
          w-16
          bg-linear-to-l
          from-surface
          to-transparent
        "
      />

      <div
        ref={track}
        className="
          flex
          w-max
          items-center
          gap-6
          will-change-transform
        "
      >
        {items.map(
          (technology, index) => (
            <TechItem
              key={`${technology.name}-${index}`}
              {...technology}
            />
          ),
        )}
      </div>
    </div>
  );
}