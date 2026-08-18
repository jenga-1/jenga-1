"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Command,
  Radio,
  X,
} from "lucide-react";

type SystemTipData = {
  eyebrow: string;

  title: string;

  description: string;

  shortcut: string;

  desktopHint: string;

  mobileHint: string;

  primaryAction: string;

  secondaryAction: string;
};

type SystemTipClientProps = {
  tip: SystemTipData;
};

const STORAGE_KEY =
  "jenga:command-center-tip-seen";

const FALLBACK_DELAY = 9000;

const HERO_DELAY = 650;

const EXIT_DURATION = 250;

export function SystemTipClient({
  tip,
}: SystemTipClientProps) {
  /*
   * mounted:
   * panel exists in DOM.
   *
   * visible:
   * panel is visually opened.
   */

  const [
    mounted,
    setMounted,
  ] = useState(false);

  const [
    visible,
    setVisible,
  ] = useState(false);

  const hasScheduledRef =
    useRef(false);

  const showTimerRef =
    useRef<number | null>(null);

  /*
   * ─────────────────────────────────────
   * STORAGE
   * ─────────────────────────────────────
   */

  const hasBeenSeen =
    useCallback(() => {
      try {
        return (
          window.localStorage.getItem(
            STORAGE_KEY,
          ) === "true"
        );
      } catch {
        return false;
      }
    }, []);

  const markAsSeen =
    useCallback(() => {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          "true",
        );
      } catch {
        /*
         * Storage may be unavailable.
         * The component can still function
         * for the current session.
         */
      }
    }, []);

  /*
   * ─────────────────────────────────────
   * SHOW
   * ─────────────────────────────────────
   */

  const showTip =
    useCallback(() => {
      if (
        hasScheduledRef.current ||
        hasBeenSeen()
      ) {
        return;
      }

      hasScheduledRef.current =
        true;

      /*
       * Mark it immediately when it is
       * actually shown.
       *
       * Reloading the page won't show it
       * repeatedly.
       */

      markAsSeen();

      setMounted(true);

      requestAnimationFrame(
        () => {
          requestAnimationFrame(
            () => {
              setVisible(true);
            },
          );
        },
      );
    }, [
      hasBeenSeen,
      markAsSeen,
    ]);

  /*
   * ─────────────────────────────────────
   * CLOSE
   * ─────────────────────────────────────
   */

  const closeTip =
    useCallback(() => {
      setVisible(false);

      window.setTimeout(() => {
        setMounted(false);
      }, EXIT_DURATION);
    }, []);

  /*
   * ─────────────────────────────────────
   * OPEN COMMAND CENTER
   * ─────────────────────────────────────
   */

  const openCommandCenter =
    useCallback(() => {
      closeTip();

      /*
       * Small delay lets the tip begin
       * disappearing before Command Center
       * materializes.
       */

      window.setTimeout(() => {
        window.dispatchEvent(
          new Event(
            "jenga:command-center",
          ),
        );
      }, 120);
    }, [closeTip]);

  /*
   * ─────────────────────────────────────
   * FIRST VISIT
   * ─────────────────────────────────────
   *
   * We wait for:
   *
   * jenga:hero-ready
   *
   * emitted by HeroMotionShell.
   *
   * FALLBACK_DELAY ensures it still works
   * if Hero doesn't emit the event.
   */

  useEffect(() => {
    if (hasBeenSeen()) {
      return;
    }

    function handleHeroReady() {
      if (
        hasScheduledRef.current
      ) {
        return;
      }

      showTimerRef.current =
        window.setTimeout(
          showTip,
          HERO_DELAY,
        );
    }

    window.addEventListener(
      "jenga:hero-ready",
      handleHeroReady,
    );

    /*
     * Fallback:
     * useful if we're on another page,
     * reduced-motion path, or the hero
     * event wasn't received.
     */

    const fallbackTimer =
      window.setTimeout(
        showTip,
        FALLBACK_DELAY,
      );

    return () => {
      window.removeEventListener(
        "jenga:hero-ready",
        handleHeroReady,
      );

      window.clearTimeout(
        fallbackTimer,
      );

      if (
        showTimerRef.current !==
        null
      ) {
        window.clearTimeout(
          showTimerRef.current,
        );
      }
    };
  }, [
    hasBeenSeen,
    showTip,
  ]);

  /*
   * Nothing is rendered until
   * the transmission is needed.
   */

  if (!mounted) {
    return null;
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      className={`
        fixed
        bottom-4
        left-4
        right-4
        z-150

        transition-all
        duration-300

        sm:left-auto
        sm:right-5
        sm:w-97.5

        lg:bottom-6
        lg:right-6

        ${
          visible
            ? `
              translate-y-0
              scale-100
              opacity-100
            `
            : `
              pointer-events-none
              translate-y-5
              scale-[0.98]
              opacity-0
            `
        }
      `}
    >
      <div
        className="
          relative
          overflow-hidden

          rounded-xl
          border
          border-neon-purple/40

          bg-[#09090d]/95

          shadow-[
            0_0_55px_rgba(131,56,236,0.14),
            0_0_28px_rgba(255,0,255,0.05)
          ]

          backdrop-blur-xl
        "
      >
        {/* CRT SCANLINES */}

        <div
          aria-hidden
          className="
            pointer-events-none

            absolute
            inset-0
            z-30

            opacity-[0.2]

            bg-[
              repeating-linear-gradient(
                to_bottom,
                transparent_0px,
                transparent_3px,
                rgba(255,255,255,0.018)_4px
              )
            ]
          "
        />

        {/* TOP SIGNAL */}

        <div
          aria-hidden
          className="
            absolute
            left-[8%]
            top-0

            h-px
            w-[38%]

            bg-linear-to-r
            from-transparent
            via-neon-pink
            to-neon-cyan/70

            shadow-[
              0_0_10px_rgba(255,0,255,0.5)
            ]
          "
        />

        {/* HEADER */}

        <header
          className="
            relative
            z-10

            flex
            items-center
            justify-between

            border-b
            border-white/6

            px-4
            py-3
          "
        >
          <div
            className="
              flex
              items-center
              gap-2

              font-mono
              text-[9px]
              text-neon-cyan
            "
          >
            <span className="relative flex size-2">
              <span
                className="
                  absolute
                  inline-flex
                  size-full
                  rounded-full

                  bg-neon-green

                  opacity-40

                  motion-safe:animate-ping
                "
              />

              <span
                className="
                  relative
                  size-2
                  rounded-full

                  bg-neon-green

                  shadow-[
                    0_0_8px_rgba(0,255,156,0.8)
                  ]
                "
              />
            </span>

            {tip.eyebrow}
          </div>

          <button
            type="button"
            aria-label="Dismiss system transmission"
            onClick={closeTip}
            className="
              grid
              size-7
              place-items-center

              rounded-md

              text-white/25

              transition

              hover:bg-white/4
              hover:text-neon-pink
            "
          >
            <X className="size-3.5" />
          </button>
        </header>

        {/* BODY */}

        <div
          className="
            relative
            z-10
            p-4
          "
        >
          <div
            className="
              flex
              items-start
              gap-3
            "
          >
            <div
              className="
                mt-0.5
                grid
                size-9
                shrink-0
                place-items-center

                rounded-lg
                border
                border-neon-purple/25

                bg-neon-purple/5

                text-neon-purple
              "
            >
              <Command className="size-4" />
            </div>

            <div className="min-w-0">
              <h2
                className="
                  font-mono
                  text-sm
                  font-semibold
                  text-white
                "
              >
                {tip.title}
              </h2>

              <p
                className="
                  mt-1.5

                  font-mono
                  text-[10px]
                  leading-5
                  text-white/35
                "
              >
                {tip.description}
              </p>
            </div>
          </div>

          {/* DESKTOP SHORTCUT */}

          <div
            className="
              mt-4
              hidden
              items-center
              justify-between

              rounded-lg
              border
              border-neon-green/15

              bg-neon-green/2.5

              px-3
              py-2.5

              sm:flex
            "
          >
            <div
              className="
                flex
                items-center
                gap-2

                font-mono
                text-[9px]
                text-white/35
              "
            >
              <Radio
                className="
                  size-3
                  text-neon-green
                "
              />

              {tip.desktopHint}
            </div>

            <kbd
              className="
                ml-3
                shrink-0

                rounded-md
                border
                border-neon-green/25

                bg-black/30

                px-2
                py-1

                font-mono
                text-[8px]
                text-neon-green

                shadow-[
                  inset_0_0_10px_rgba(0,255,156,0.04)
                ]
              "
            >
              {tip.shortcut}
            </kbd>
          </div>

          {/* MOBILE MESSAGE */}

          <p
            className="
              mt-4

              font-mono
              text-[9px]
              leading-5
              text-white/35

              sm:hidden
            "
          >
            {tip.mobileHint}
          </p>

          {/* ACTIONS */}

          <div
            className="
              mt-4
              flex
              flex-col
              gap-2

              min-[390px]:flex-row
            "
          >
            <button
              type="button"
              onClick={
                openCommandCenter
              }
              className="
                group
                flex
                flex-1
                items-center
                justify-center
                gap-2

                rounded-lg
                border
                border-neon-pink/40

                bg-neon-pink/5

                px-3
                py-2.5

                font-mono
                text-[9px]
                text-[#ff8acb]

                transition

                hover:border-neon-pink/70
                hover:bg-neon-pink/9

                hover:shadow-[
                  0_0_24px_rgba(255,0,255,0.1)
                ]
              "
            >
              <span
                className="
                  transition
                  group-hover:translate-x-0.5
                "
              >
                &gt;_
              </span>

              {tip.primaryAction}
            </button>

            <button
              type="button"
              onClick={closeTip}
              className="
                rounded-lg
                border
                border-white/[0.07]

                bg-white/1.5

                px-4
                py-2.5

                font-mono
                text-[9px]
                text-white/30

                transition

                hover:border-white/15
                hover:bg-white/3
                hover:text-white/60
              "
            >
              {tip.secondaryAction}
            </button>
          </div>
        </div>

        {/* BOTTOM STATUS */}

        <div
          className="
            relative
            z-10

            flex
            items-center
            gap-2

            border-t
            border-white/5

            px-4
            py-2

            font-mono
            text-[8px]
            text-neon-green/35
          "
        >
          <span>
            ●
          </span>

          JENGA_OS // TIP 01
        </div>
      </div>
    </aside>
  );
}