"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type HeroMotionShellProps = {
  children: ReactNode;
};

const BOOT_STORAGE_KEY = "jenga:boot-complete";
const BOOT_COMPLETE_EVENT = "jenga:boot-complete";
const HERO_READY_EVENT = "jenga:hero-ready";

export function HeroMotionShell({ children }: HeroMotionShellProps) {
  const scope = useRef<HTMLDivElement>(null);
  
  const [bootReady, setBootReady] = useState(false);
  /*
   * ─────────────────────────────────────
   * WAIT FOR JENGA BOOT
   * ─────────────────────────────────────
   *
   * First visit:
   *
   * BootScreen
   * → dispatch jenga:boot-complete
   * → bootReady = true
   *
   * Reload during the same session:
   *
   * sessionStorage already contains
   * jenga:boot-complete
   * → bootReady = true immediately
   */
  useLayoutEffect(() => {
    function handleBootComplete() {
      setBootReady(true);
    }

    window.addEventListener(BOOT_COMPLETE_EVENT, handleBootComplete);

    /*
     * When returning to Home during the
     * same session, BootScreen has already
     * completed.
     *
     * This check must happen before paint,
     * otherwise the Hero is visible for one
     * frame before GSAP applies its initial
     * hidden state.
     */

    try {
      const completed =
        window.sessionStorage.getItem(BOOT_STORAGE_KEY) === "true";

      if (completed) {
        setBootReady(true);
      }
    } catch {
      /*
       * Never leave Hero blocked if
       * sessionStorage is unavailable.
       */

      setBootReady(true);
    }

    return () => {
      window.removeEventListener(BOOT_COMPLETE_EVENT, handleBootComplete);
    };
  }, []);

  /*
   * ─────────────────────────────────────
   * HERO MOTION
   * ─────────────────────────────────────
   */
  useGSAP(
    () => {
      /*
       * Critical:
       *
       * Do absolutely nothing while the
       * global BootScreen is running.
       */
      if (!bootReady) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      /*
       * Reduced motion:
       *
       * We don't run the Hero timeline,
       * but we still tell the rest of
       * JENGA_OS that the Hero is ready.
       *
       * This is what allows SystemTip
       * to continue its flow.
       */
      if (reducedMotion) {
        const timer = window.setTimeout(() => {
          window.dispatchEvent(new Event(HERO_READY_EVENT));
        }, 500);

        return () => {
          window.clearTimeout(timer);
        };
      }

      /*
       * ─────────────────────────────
       * TARGETS
       * ─────────────────────────────
       */

      const boot = "[data-hero-boot]";

      const titleFirst = '[data-glitch-line="first"]';

      const titleSecond = '[data-glitch-line="second"]';

      const role = "[data-hero-role]";

      const tagline = "[data-hero-tagline]";

      const actions = "[data-hero-actions]";

      const profile = "[data-hero-profile]";

      const planet = "[data-hero-planet]";

      const orbit = "[data-hero-orbit]";

      /*
       * ─────────────────────────────
       * INITIAL STATE
       * ─────────────────────────────
       */

      gsap.set(boot, {
        autoAlpha: 0,
        y: 8,
      });

      gsap.set(titleFirst, {
        autoAlpha: 0,
        x: -24,
        clipPath: "inset(0 100% 0 0)",
      });

      gsap.set(titleSecond, {
        autoAlpha: 0,
        x: -32,
        clipPath: "inset(0 100% 0 0)",
      });

      gsap.set(role, {
        autoAlpha: 0,
        y: 12,
      });

      gsap.set(tagline, {
        autoAlpha: 0,
        y: 12,
      });

      gsap.set(actions, {
        autoAlpha: 0,
        y: 16,
      });

      gsap.set(profile, {
        autoAlpha: 0,
        x: 45,
        y: 12,
        scale: 0.98,
      });

      gsap.set(planet, {
        autoAlpha: 0.35,
        scale: 0.94,
      });

      /*
       * ─────────────────────────────
       * MAIN HERO BOOT SEQUENCE
       * ─────────────────────────────
       *
       * When this timeline finishes,
       * HeroMotionShell announces:
       *
       * jenga:hero-ready
       *
       * SystemTip listens for this.
       */

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },

        onComplete: () => {
          window.dispatchEvent(new Event(HERO_READY_EVENT));
        },
      });

      timeline

        /*
         * Environment wakes up
         */
        .to(planet, {
          autoAlpha: 1,
          scale: 1,

          duration: 1.2,

          ease: "power2.out",
        })

        /*
         * > booting_jenga_os.exe
         */
        .to(
          boot,
          {
            autoAlpha: 1,
            y: 0,

            duration: 0.3,
          },
          0.15,
        )

        /*
         * JENGA //
         */
        .to(
          titleFirst,
          {
            autoAlpha: 1,

            x: 0,

            clipPath: "inset(0 0% 0 0)",

            duration: 0.5,

            ease: "power4.out",
          },
          0.45,
        )

        /*
         * Small signal instability
         */
        .to(titleFirst, {
          x: 7,

          duration: 0.045,

          repeat: 3,
          yoyo: true,

          ease: "none",
        })

        /*
         * SYSTEM ONLINE
         */
        .to(
          titleSecond,
          {
            autoAlpha: 1,

            x: 0,

            clipPath: "inset(0 0% 0 0)",

            duration: 0.6,

            ease: "power4.out",
          },
          "-=0.18",
        )

        /*
         * CRT kick
         */
        .to(titleSecond, {
          x: -8,

          duration: 0.05,

          repeat: 3,
          yoyo: true,

          ease: "none",
        })

        /*
         * Frontend Developer
         * →
         * Full Stack Developer
         */
        .to(
          role,
          {
            autoAlpha: 1,
            y: 0,

            duration: 0.35,
          },
          "-=0.08",
        )

        /*
         * Tagline
         */
        .to(
          tagline,
          {
            autoAlpha: 1,
            y: 0,

            duration: 0.35,
          },
          "-=0.15",
        )

        /*
         * CTA buttons
         */
        .to(
          actions,
          {
            autoAlpha: 1,
            y: 0,

            duration: 0.4,
          },
          "-=0.15",
        )

        /*
         * GitHub / Discord profile card
         */
        .to(
          profile,
          {
            autoAlpha: 1,

            x: 0,
            y: 0,

            scale: 1,

            duration: 0.7,

            ease: "power3.out",
          },
          "-=0.65",
        );

      /*
       * ─────────────────────────────
       * AMBIENT MOTION
       * ─────────────────────────────
       *
       * These start after / alongside
       * the principal sequence and keep
       * running while the Hero exists.
       */

      gsap.to(profile, {
        y: -5,

        duration: 3.2,

        repeat: -1,
        yoyo: true,

        ease: "sine.inOut",

        /*
         * Don't start floating until the
         * reveal sequence has finished.
         */
        delay: timeline.duration(),
      });

      gsap.to(orbit, {
        rotate: 360,

        transformOrigin: "50% 50%",

        duration: 38,

        repeat: -1,

        ease: "none",
      });
    },
    {
      scope,

      /*
       * Critical:
       *
       * useGSAP must execute again when
       * BootScreen changes bootReady:
       *
       * false → true
       */
      dependencies: [bootReady],
    },
  );

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
