"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type ProjectCardShellProps = {
  children: ReactNode;
  active?: boolean;
};

export function ProjectCardShell({
  children,
  active = false,
}: ProjectCardShellProps) {
  const cardRef =
    useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;

      if (!card) {
        return;
      }

      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

      const finePointer =
        window.matchMedia(
          "(pointer: fine)",
        ).matches;

      if (
        reducedMotion ||
        !finePointer
      ) {
        return;
      }

      const rotateX = gsap.quickTo(
        card,
        "rotationX",
        {
          duration: 0.4,
          ease: "power3.out",
        },
      );

      const rotateY = gsap.quickTo(
        card,
        "rotationY",
        {
          duration: 0.4,
          ease: "power3.out",
        },
      );

      const moveY = gsap.quickTo(
        card,
        "y",
        {
          duration: 0.35,
          ease: "power3.out",
        },
      );

      const onPointerMove = (
        event: PointerEvent,
      ) => {
        const rect =
          card.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) /
            rect.width -
          0.5;

        const y =
          (event.clientY - rect.top) /
            rect.height -
          0.5;

        rotateY(x * 4);
        rotateX(y * -4);

        moveY(active ? -8 : -5);
      };

      const reset = () => {
        rotateX(0);
        rotateY(0);

        moveY(
          active ? -4 : 0,
        );
      };

      card.addEventListener(
        "pointermove",
        onPointerMove,
      );

      card.addEventListener(
        "pointerleave",
        reset,
      );

      return () => {
        card.removeEventListener(
          "pointermove",
          onPointerMove,
        );

        card.removeEventListener(
          "pointerleave",
          reset,
        );
      };
    },
    {
      scope: cardRef,
    },
  );

  return (
    <div
      ref={cardRef}
      className="
        h-full
        will-change-transform
        transform-3d
      "
    >
      {children}
    </div>
  );
}