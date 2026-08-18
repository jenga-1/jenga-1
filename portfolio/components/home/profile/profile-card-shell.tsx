"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type ProfileCardShellProps = {
  children: ReactNode;
};

export function ProfileCardShell({
  children,
}: ProfileCardShellProps) {
  const cardRef =
    useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;

      if (!card) {
        return;
      }

      const reduceMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

      const finePointer =
        window.matchMedia(
          "(pointer: fine)",
        ).matches;

      if (
        reduceMotion ||
        !finePointer
      ) {
        return;
      }

      const rotateX = gsap.quickTo(
        card,
        "rotationX",
        {
          duration: 0.45,
          ease: "power3.out",
        },
      );

      const rotateY = gsap.quickTo(
        card,
        "rotationY",
        {
          duration: 0.45,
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
          rect.width;

        const y =
          (event.clientY - rect.top) /
          rect.height;

        const normalizedX =
          x - 0.5;

        const normalizedY =
          y - 0.5;

        rotateY(
          normalizedX * 5,
        );

        rotateX(
          normalizedY * -5,
        );
      };

      const onPointerLeave = () => {
        rotateX(0);
        rotateY(0);
      };

      card.addEventListener(
        "pointermove",
        onPointerMove,
      );

      card.addEventListener(
        "pointerleave",
        onPointerLeave,
      );

      return () => {
        card.removeEventListener(
          "pointermove",
          onPointerMove,
        );

        card.removeEventListener(
          "pointerleave",
          onPointerLeave,
        );
      };
    },
    {
      scope: cardRef,
    },
  );

  return (
    <article
      ref={cardRef}
      data-hero-profile
      className="
        relative
        z-20
        overflow-hidden
        rounded-2xl
        border
        border-neon-purple/55
        bg-surface/90
        p-6
        shadow-[0_0_45px_rgba(131,56,236,0.12)]
        backdrop-blur-xl
        will-change-transform
        transform-3d
        lg:p-8
      "
    >
      {/* ambient internal light */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          size-56
          rounded-full
          bg-neon-purple/10
          blur-3xl
        "
      />

      {/* top reflection */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-x-8
          top-0
          h-px
          bg-linear-to-r
          from-transparent
          via-neon-pink/50
          to-transparent
        "
      />

      <div className="relative z-10">
        {children}
      </div>
    </article>
  );
}