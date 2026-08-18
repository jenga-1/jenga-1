"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { BootGrid } from "./boot-grid";
import { BootProgress } from "./boot-progress";

gsap.registerPlugin(useGSAP);

type BootData = {
  command: string;
  phase: string;

  title: string;

  readyLabel: string;

  modules: readonly string[];
};

type BootScreenClientProps = {
  boot: BootData;
};

const STORAGE_KEY = "jenga:boot-complete";

const BOOT_COMPLETE_EVENT = "jenga:boot-complete";

export function BootScreenClient({ boot }: BootScreenClientProps) {
  const scope = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);

  const [progress, setProgress] = useState(0);

  const [currentModule, setCurrentModule] = useState(0);

  const [ready, setReady] = useState(false);

  /*
   * ─────────────────────────────
   * SHOULD BOOT RUN?
   * ─────────────────────────────
   */

  useLayoutEffect(() => {
    try {
      const completed = window.sessionStorage.getItem(STORAGE_KEY) === "true";

      if (completed) {
        return;
      }
    } catch {
      /*
       * If sessionStorage is unavailable,
       * simply allow the boot sequence.
       */
    }

    /*
     * First boot always starts at top.
     */

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    document.documentElement.dataset.jengaBooting = "true";

    setMounted(true);
  }, []);

  /*
   * ─────────────────────────────
   * SCROLL LOCK
   * ─────────────────────────────
   */

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      delete document.documentElement.dataset.jengaBooting;
    };
  }, [mounted]);

  /*
   * ─────────────────────────────
   * BOOT ANIMATION
   * ─────────────────────────────
   */

  useGSAP(
    () => {
      if (!mounted || !scope.current) {
        return;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      /*
       * REDUCED MOTION
       */

      if (reduceMotion) {
        setProgress(100);

        setCurrentModule(Math.max(boot.modules.length - 1, 0));

        setReady(true);

        try {
          window.sessionStorage.setItem(STORAGE_KEY, "true");
        } catch {}

        const timer = window.setTimeout(() => {
          window.dispatchEvent(new Event(BOOT_COMPLETE_EVENT));

          setMounted(false);
        }, 500);

        return () => {
          window.clearTimeout(timer);
        };
      }

      /*
       * VISUAL AMBIENT MOTION
       */

      gsap.to("[data-boot-orbit]", {
        rotation: 4,

        duration: 5,

        repeat: -1,
        yoyo: true,

        ease: "sine.inOut",
      });

      gsap.to("[data-boot-ring]", {
        rotation: 354,

        duration: 28,

        repeat: -1,

        ease: "none",
      });

      gsap.to("[data-boot-grid]", {
        y: 30,

        duration: 4,

        repeat: -1,
        yoyo: true,

        ease: "sine.inOut",
      });

      /*
       * PROGRESS OBJECT
       */

      const state = {
        progress: 0,
      };

      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },
      });

      function progressTo(
        value: number,
        duration: number,
        moduleIndex: number,
      ) {
        timeline.to(state, {
          progress: value,

          duration,

          ease: "power1.inOut",

          onStart: () => {
            setCurrentModule(Math.min(moduleIndex, boot.modules.length - 1));
          },

          onUpdate: () => {
            setProgress(Math.round(state.progress));
          },
        });
      }

      /*
       * COMMAND
       */

      timeline.fromTo(
        "[data-boot-command]",
        {
          autoAlpha: 0,
          y: 8,
        },
        {
          autoAlpha: 1,
          y: 0,

          duration: 0.25,
        },
      );

      /*
       * INITIALIZING
       */

      timeline.fromTo(
        "[data-boot-title]",
        {
          autoAlpha: 0,
          x: -18,
        },
        {
          autoAlpha: 1,
          x: 0,

          duration: 0.35,

          ease: "power4.out",
        },
        "-=0.05",
      );

      /*
       * GLITCH KICK
       */

      timeline.to("[data-boot-title]", {
        x: 6,

        duration: 0.04,

        repeat: 3,
        yoyo: true,

        ease: "none",
      });

      /*
       * IRREGULAR PROGRESS
       */

      progressTo(12, 0.18, 0);

      progressTo(27, 0.22, 1);

      timeline.to(
        {},
        {
          duration: 0.12,
        },
      );

      progressTo(41, 0.18, 1);

      progressTo(63, 0.28, 2);

      progressTo(79, 0.22, 3);

      timeline.to(
        {},
        {
          duration: 0.18,
        },
      );

      progressTo(83, 0.15, 3);

      progressTo(97, 0.3, 4);

      timeline.to(
        {},
        {
          duration: 0.12,
        },
      );

      progressTo(100, 0.18, 4);

      /*
       * SYSTEM READY
       */

      timeline.call(() => {
        setReady(true);
      });

      timeline.to("[data-boot-title]", {
        autoAlpha: 0.25,

        duration: 0.05,

        repeat: 3,
        yoyo: true,

        ease: "none",
      });

      timeline.to(
        {},
        {
          duration: 0.35,
        },
      );

      /*
       * IMPORTANT:
       *
       * Start the Hero while the Boot
       * overlay is beginning to disappear.
       *
       * This hides the transition between
       * both animation systems.
       */

      timeline.call(() => {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "true");
        } catch {}

        window.dispatchEvent(new Event(BOOT_COMPLETE_EVENT));
      });

      /*
       * EXIT
       */

      timeline.to(scope.current, {
        autoAlpha: 0,

        duration: 0.5,

        ease: "power2.inOut",
      });

      timeline.call(() => {
        setMounted(false);
      });

      return () => {
        timeline.kill();
      };
    },
    {
      scope,

      dependencies: [mounted],
    },
  );

  if (!mounted) {
    return null;
  }

  const moduleName = boot.modules[currentModule] ?? "";

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="
        fixed
        inset-0
        z-300

        overflow-hidden

        bg-[#050507]/80

        backdrop-blur-[1px]
      "
    >
      <BootGrid />

      {/* CRT */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-40

          bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(255,255,255,0.018)_4px)]

          opacity-60
        "
      />

      {/* CONTENT */}

      <div
        className="
          relative
          z-30

          mx-auto

          flex
          h-full
          w-full
          max-w-[1800px]
          flex-col

          px-5
          pb-12
          pt-[12vh]

          sm:px-8

          lg:px-14
          lg:pt-[14vh]
        "
      >
        {/* COMMAND */}

        <div
          data-boot-command
          className="
            flex
            flex-wrap
            items-center
            gap-x-4
            gap-y-1

            font-mono
            text-xs
            text-neon-cyan

            sm:text-sm
            lg:text-base
          "
        >
          <span className="text-neon-green">&gt;</span>

          <span>{boot.command}</span>

          <span className="text-white/25">//</span>

          <span>{boot.phase}</span>

          <span
            className="
              inline-block
              h-[1em]
              w-[0.5em]

              bg-neon-cyan

              shadow-[0_0_10px_rgba(0,229,255,0.7)]

              motion-safe:animate-pulse
            "
          />
        </div>

        {/* TITLE */}

        <div
          className="
            relative
            mt-8
            w-fit

            sm:mt-10
          "
        >
          {/* RGB GHOST */}

          <span
            aria-hidden
            className="
              absolute
              inset-0

              translate-x-0.75
              translate-y-0.5

              whitespace-nowrap

              font-pixel
              text-[clamp(1.15rem,5.2vw,2rem)]
              tracking-[-0.04em]
              text-neon-pink/55

              blur-[0.4px]

              min-[430px]:text-[clamp(1.5rem,5.4vw,2.8rem)]

              sm:text-[clamp(2.6rem,6.2vw,5rem)]
              sm:tracking-normal

              lg:text-[clamp(3.4rem,5vw,6rem)]
            "
          >
            {ready ? boot.readyLabel : boot.title}
          </span>

          <h1
            data-boot-title
            className="
    relative
    z-10

    whitespace-nowrap

    font-pixel
    text-[clamp(1.15rem,5.2vw,2rem)]
    tracking-[-0.04em]
    text-neon-cyan

    drop-shadow-[0_0_12px_rgba(0,229,255,0.45)]

    min-[430px]:text-[clamp(1.5rem,5.4vw,2.8rem)]

    sm:text-[clamp(2.6rem,6.2vw,5rem)]
    sm:tracking-normal

    lg:text-[clamp(3.4rem,5vw,6rem)]
  "
          >
            {ready ? boot.readyLabel : boot.title}
          </h1>
        </div>

        {/* PROGRESS */}

        <div
          className="
            mt-7
            max-w-337.5

            sm:mt-9
          "
        >
          <BootProgress progress={progress} />
        </div>

        {/* MODULE STATUS */}

        <div
          className="
            mt-4

            flex
            max-w-337.5
            items-center
            justify-between
            gap-4

            border-t
            border-neon-cyan/10

            pt-3

            font-mono
            text-[9px]

            sm:text-[10px]
          "
        >
          <span className="text-white/25">
            MODULE //
            <span className="ml-2 text-neon-cyan/70">{moduleName}</span>
          </span>

          <span className={ready ? "text-neon-green" : "text-neon-pink/60"}>
            {ready ? "[ OK ]" : "[ LOADING ]"}
          </span>
        </div>
      </div>
    </div>
  );
}
