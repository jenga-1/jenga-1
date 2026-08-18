"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { Search, X } from "lucide-react";

import { CommandItem } from "./command-item";

import type { CommandIconName } from "./command-icons";

gsap.registerPlugin(useGSAP);

type Command = {
  id: string;

  label: string;
  description: string;

  href: string;

  icon: CommandIconName;

  keywords: readonly string[];

  external: boolean;
};

type CommandCenterDialogProps = {
  placeholder: string;

  commands: readonly Command[];
};

export function CommandCenterDialog({
  placeholder,
  commands,
}: CommandCenterDialogProps) {
  /*
   * mounted:
   * Controls whether the dialog exists in the DOM.
   *
   * open:
   * Controls whether the mounted dialog is visually open.
   */

  const [mounted, setMounted] = useState(false);

  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  /*
   * DOM refs
   */

  const inputRef = useRef<HTMLInputElement>(null);

  const overlayRef = useRef<HTMLDivElement>(null);

  const dialogRef = useRef<HTMLDivElement>(null);

  const listRef = useRef<HTMLDivElement>(null);

  /*
   * Prevent the initial
   * mounted=true / open=false state
   * from being interpreted as a close.
   */

  const hasOpenedRef = useRef(false);

  /*
   * Frame used while mounting.
   */

  const openingFrameRef = useRef<number | null>(null);

  /*
   * ─────────────────────────────────────────
   * FOCUS INPUT
   * ─────────────────────────────────────────
   */

  const focusInput = useCallback(() => {
    const input = inputRef.current;

    if (!input) {
      return;
    }

    input.focus({
      preventScroll: true,
    });

    const cursorPosition = input.value.length;

    try {
      input.setSelectionRange(cursorPosition, cursorPosition);
    } catch {
      /*
       * Ignore browsers/input states
       * where selection is unavailable.
       */
    }
  }, []);

  /*
   * ─────────────────────────────────────────
   * COMMAND FILTERING
   * ─────────────────────────────────────────
   */

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return commands;
    }

    return commands.filter((command) => {
      const searchable = [
        command.label,
        command.description,
        ...command.keywords,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalized);
    });
  }, [commands, query]);

  /*
   * Reset keyboard selection
   * when search changes.
   */

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  /*
   * ─────────────────────────────────────────
   * OPEN / CLOSE API
   * ─────────────────────────────────────────
   */

  const requestOpen = useCallback(() => {
    /*
     * Every new opening starts
     * from a clean search state.
     */

    setQuery("");
    setActiveIndex(0);

    /*
     * Dialog can still be mounted
     * because its closing animation
     * hasn't finished.
     */

    if (mounted) {
      setOpen(true);

      requestAnimationFrame(() => {
        focusInput();
      });

      return;
    }

    /*
     * Mount first.
     *
     * open=true happens on the next frame.
     */

    setMounted(true);
  }, [mounted, focusInput]);

  const requestClose = useCallback(() => {
    if (!mounted) {
      return;
    }

    /*
     * Cancel pending opening frame
     * if closed immediately.
     */

    if (openingFrameRef.current !== null) {
      cancelAnimationFrame(openingFrameRef.current);

      openingFrameRef.current = null;
    }

    setOpen(false);
  }, [mounted]);

  /*
   * ─────────────────────────────────────────
   * MOUNT → OPEN
   * ─────────────────────────────────────────
   */

  useEffect(() => {
    if (!mounted) {
      return;
    }

    if (open) {
      return;
    }

    /*
     * If it has already opened,
     * open=false means we're closing.
     */

    if (hasOpenedRef.current) {
      return;
    }

    openingFrameRef.current = requestAnimationFrame(() => {
      openingFrameRef.current = null;

      setOpen(true);
    });

    return () => {
      if (openingFrameRef.current !== null) {
        cancelAnimationFrame(openingFrameRef.current);

        openingFrameRef.current = null;
      }
    };
  }, [mounted, open]);

  /*
   * ─────────────────────────────────────────
   * AUTOFOCUS FALLBACK
   * ─────────────────────────────────────────
   *
   * We focus more than once intentionally.
   *
   * Some browsers can move focus while
   * the GSAP entrance animation is starting.
   */

  useEffect(() => {
    if (!mounted || !open) {
      return;
    }

    let secondFrame: number | null = null;

    const firstFrame = requestAnimationFrame(() => {
      focusInput();

      secondFrame = requestAnimationFrame(() => {
        focusInput();
      });
    });

    /*
     * Final safety focus after the modal
     * has had time to materialize.
     */

    const timer = window.setTimeout(() => {
      focusInput();
    }, 100);

    return () => {
      cancelAnimationFrame(firstFrame);

      if (secondFrame !== null) {
        cancelAnimationFrame(secondFrame);
      }

      window.clearTimeout(timer);
    };
  }, [mounted, open, focusInput]);

  /*
   * ─────────────────────────────────────────
   * GSAP OPEN / CLOSE
   * ─────────────────────────────────────────
   */

  useGSAP(
    () => {
      if (!mounted || !overlayRef.current || !dialogRef.current) {
        return;
      }

      const overlay = overlayRef.current;

      const dialog = dialogRef.current;

      const items = listRef.current?.querySelectorAll<HTMLElement>(
        "[data-command-item]",
      );

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      /*
       * Stop previous tweens so rapid
       * open / close doesn't corrupt state.
       */

      gsap.killTweensOf(overlay);

      gsap.killTweensOf(dialog);

      if (items?.length) {
        gsap.killTweensOf(items);
      }

      /*
       * ─────────────────────────────
       * INITIAL MOUNTED STATE
       * ─────────────────────────────
       */

      if (!open && !hasOpenedRef.current) {
        gsap.set(overlay, {
          autoAlpha: 0,
        });

        gsap.set(dialog, {
          autoAlpha: 0,
          y: -18,
          scale: 0.975,
        });

        return;
      }

      /*
       * ─────────────────────────────
       * REDUCED MOTION
       * ─────────────────────────────
       */

      if (reduceMotion) {
        if (open) {
          hasOpenedRef.current = true;

          gsap.set(overlay, {
            autoAlpha: 1,
          });

          gsap.set(dialog, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          });

          if (items?.length) {
            gsap.set(items, {
              autoAlpha: 1,
              x: 0,
            });
          }

          requestAnimationFrame(() => {
            focusInput();
          });

          return;
        }

        gsap.set(overlay, {
          autoAlpha: 0,
        });

        gsap.set(dialog, {
          autoAlpha: 0,
        });

        hasOpenedRef.current = false;

        setMounted(false);

        return;
      }

      /*
       * ─────────────────────────────
       * OPEN
       * ─────────────────────────────
       */

      if (open) {
        hasOpenedRef.current = true;

        const timeline = gsap.timeline({
          /*
           * Focus as soon as the
           * visual opening starts.
           */
          onStart: () => {
            requestAnimationFrame(() => {
              focusInput();
            });
          },

          /*
           * Focus again once everything
           * has fully materialized.
           */
          onComplete: () => {
            focusInput();
          },
        });

        timeline.fromTo(
          overlay,
          {
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,

            duration: 0.22,

            ease: "power2.out",
          },
        );

        timeline.fromTo(
          dialog,
          {
            autoAlpha: 0,

            y: -18,

            scale: 0.975,

            filter: "blur(6px)",
          },
          {
            autoAlpha: 1,

            y: 0,

            scale: 1,

            filter: "blur(0px)",

            duration: 0.32,

            ease: "power3.out",
          },
          "-=0.12",
        );

        if (items?.length) {
          timeline.fromTo(
            items,
            {
              autoAlpha: 0,

              x: -10,
            },
            {
              autoAlpha: 1,

              x: 0,

              duration: 0.2,

              stagger: 0.035,

              ease: "power2.out",
            },
            "-=0.16",
          );
        }

        return () => {
          timeline.kill();
        };
      }

      /*
       * ─────────────────────────────
       * CLOSE
       * ─────────────────────────────
       */

      const timeline = gsap.timeline({
        onComplete: () => {
          hasOpenedRef.current = false;

          setMounted(false);
        },
      });

      timeline.to(dialog, {
        autoAlpha: 0,

        y: -10,

        scale: 0.985,

        duration: 0.18,

        ease: "power2.in",
      });

      timeline.to(
        overlay,
        {
          autoAlpha: 0,

          duration: 0.16,

          ease: "power2.in",
        },
        "-=0.08",
      );

      return () => {
        timeline.kill();
      };
    },
    {
      dependencies: [mounted, open, focusInput],
    },
  );

  /*
   * ─────────────────────────────────────────
   * GLOBAL KEYBOARD SHORTCUTS
   * ─────────────────────────────────────────
   *
   * This remains the ONLY global
   * Command Center keyboard listener.
   */

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      /*
       * Command Center stays disabled
       * during JENGA_OS boot.
       */

      if (document.documentElement.dataset.jengaBooting === "true") {
        return;
      }

      const commandShortcut =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      /*
       * CTRL + K
       * CMD  + K
       */

      if (commandShortcut) {
        event.preventDefault();

        if (mounted && open) {
          requestClose();
        } else {
          requestOpen();
        }

        return;
      }

      /*
       * ESC
       */

      if (event.key === "Escape" && mounted) {
        event.preventDefault();

        requestClose();

        return;
      }

      /*
       * ─────────────────────────────
       * FOCUS SAFETY NET
       * ─────────────────────────────
       *
       * If the modal is open but focus
       * was stolen for any reason,
       * typing should STILL work.
       */

      if (!mounted || !open || document.activeElement === inputRef.current) {
        return;
      }

      /*
       * Arrow down
       */

      if (event.key === "ArrowDown") {
        event.preventDefault();

        focusInput();

        if (filteredCommands.length > 0) {
          setActiveIndex((current) =>
            current >= filteredCommands.length - 1 ? 0 : current + 1,
          );
        }

        return;
      }

      /*
       * Arrow up
       */

      if (event.key === "ArrowUp") {
        event.preventDefault();

        focusInput();

        if (filteredCommands.length > 0) {
          setActiveIndex((current) =>
            current <= 0 ? filteredCommands.length - 1 : current - 1,
          );
        }

        return;
      }

      /*
       * Backspace
       */

      if (event.key === "Backspace") {
        event.preventDefault();

        focusInput();

        setQuery((current) => current.slice(0, -1));

        return;
      }

      /*
       * Printable characters.
       *
       * This is the important fallback:
       * even if focus failed for one frame,
       * the FIRST typed character is not lost.
       */

      const isPrintable =
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey;

      if (isPrintable) {
        event.preventDefault();

        focusInput();

        setQuery((current) => current + event.key);
      }
    }

    /*
     * Allows other UI parts,
     * such as SYSTEM TIP,
     * to open the Command Center.
     */

    function handleExternalOpen() {
      requestOpen();
    }

    window.addEventListener("keydown", handleKeyDown);

    window.addEventListener("jenga:command-center", handleExternalOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("jenga:command-center", handleExternalOpen);
    };
  }, [
    mounted,
    open,
    filteredCommands.length,
    requestOpen,
    requestClose,
    focusInput,
  ]);

  /*
   * ─────────────────────────────────────────
   * BODY SCROLL LOCK
   * ─────────────────────────────────────────
   */

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted]);

  /*
   * ─────────────────────────────────────────
   * EXECUTE COMMAND
   * ─────────────────────────────────────────
   */

  function executeCommand(command: Command) {
    /*
     * External links should open
     * directly from the interaction.
     */

    if (command.external) {
      window.open(command.href, "_blank", "noopener,noreferrer");

      requestClose();

      return;
    }

    /*
     * Internal navigation waits briefly
     * for the closing animation.
     */

    requestClose();

    window.setTimeout(() => {
      const element = document.querySelector(command.href);

      if (!element) {
        return;
      }

      element.scrollIntoView({
        behavior: "smooth",

        block: "start",
      });

      history.replaceState(null, "", command.href);
    }, 160);
  }

  /*
   * ─────────────────────────────────────────
   * INPUT KEYBOARD NAVIGATION
   * ─────────────────────────────────────────
   */

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (filteredCommands.length === 0) {
      return;
    }

    /*
     * NEXT
     */

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((current) =>
        current >= filteredCommands.length - 1 ? 0 : current + 1,
      );

      return;
    }

    /*
     * PREVIOUS
     */

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((current) =>
        current <= 0 ? filteredCommands.length - 1 : current - 1,
      );

      return;
    }

    /*
     * EXECUTE
     */

    if (event.key === "Enter") {
      event.preventDefault();

      const command = filteredCommands[activeIndex];

      if (command) {
        executeCommand(command);
      }
    }
  }

  /*
   * Keep mounted while
   * exit animation runs.
   */

  if (!mounted) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className="
        fixed
        inset-0
        z-200

        flex
        items-start
        justify-center

        bg-black/70

        px-3
        pt-[8vh]

        backdrop-blur-md

        sm:px-4
        sm:pt-[15vh]
      "
      onMouseDown={(event) => {
        /*
         * Close only when clicking
         * the actual backdrop.
         */

        if (event.target === event.currentTarget) {
          requestClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Jenga Command Center"
        className="
          relative

          w-full
          max-w-2xl

          overflow-hidden

          rounded-xl
          border
          border-neon-purple/40

          bg-[#09090d]/95

          shadow-[0_0_80px_rgba(131,56,236,0.16),0_0_40px_rgba(255,0,255,0.06)]

          sm:rounded-2xl
        "
      >
        {/* CRT SCANLINES */}

        <div
          aria-hidden
          className="
            pointer-events-none

            absolute
            inset-0
            z-50

            opacity-[0.25]

            bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(255,255,255,0.018)_4px)]
          "
        />

        {/* TOP SIGNAL — PINK */}

        <div
          aria-hidden
          className="
            pointer-events-none

            absolute
            left-[12%]
            top-0
            z-40

            h-px
            w-[24%]

            bg-neon-pink/60

            shadow-[0_0_8px_rgba(255,0,255,0.5)]
          "
        />

        {/* TOP SIGNAL — CYAN */}

        <div
          aria-hidden
          className="
            pointer-events-none

            absolute
            right-[8%]
            top-0
            z-40

            h-px
            w-[12%]

            bg-neon-cyan/50

            shadow-[0_0_8px_rgba(0,229,255,0.5)]
          "
        />

        {/* INPUT */}

        <div
          className="
            relative
            z-10

            flex
            items-center
            gap-3

            border-b
            border-white/[0.07]

            px-4
            py-4
          "
        >
          <span
            className="
              font-mono
              text-neon-green
            "
          >
            &gt;
          </span>

          <Search
            className="
              size-4
              shrink-0
              text-neon-cyan/50
            "
          />

          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            className="
              min-w-0
              flex-1

              bg-transparent

              font-mono
              text-sm
              text-white

              outline-none

              placeholder:text-white/20
            "
          />

          <button
            type="button"
            aria-label="Close command center"
            onClick={requestClose}
            className="
              grid
              size-7
              shrink-0
              place-items-center

              rounded-md
              border
              border-white/6

              text-white/35

              transition

              hover:border-neon-pink/30
              hover:text-neon-pink
            "
          >
            <X className="size-3.5" />
          </button>
        </div>

        {/* SYSTEM LABEL */}

        <div
          className="
            relative
            z-10

            flex
            items-center
            justify-between

            px-4
            pb-2
            pt-3

            font-mono
            text-[9px]
          "
        >
          <span className="text-neon-pink/60">JENGA_OS // COMMAND CENTER</span>

          <span className="text-white/20">
            {filteredCommands.length} COMMANDS
          </span>
        </div>

        {/* COMMAND LIST */}

        <div
          ref={listRef}
          className="
            relative
            z-10

            max-h-[55vh]

            space-y-1

            overflow-y-auto

            px-2
            pb-2

            scrollbar-none
            [&::-webkit-scrollbar]:hidden
          "
        >
          {filteredCommands.length > 0 ? (
            filteredCommands.map((command, index) => (
              <CommandItem
                key={command.id}
                {...command}
                active={index === activeIndex}
                onSelect={() => {
                  executeCommand(command);
                }}
              />
            ))
          ) : (
            <div
              className="
                px-4
                py-12

                text-center
                font-mono
              "
            >
              <p className="text-sm text-white/35">NO COMMAND FOUND_</p>

              <p
                className="
                  mt-2
                  text-[10px]
                  text-neon-pink/40
                "
              >
                TRY ANOTHER SIGNAL
              </p>
            </div>
          )}
        </div>

        {/* FOOTER CONTROLS */}

        <div
          className="
            relative
            z-10

            flex
            flex-wrap
            items-center

            gap-x-5
            gap-y-2

            border-t
            border-white/6

            px-4
            py-3

            font-mono
            text-[9px]
            text-white/25
          "
        >
          <span>↑↓ NAVIGATE</span>

          <span>↵ EXECUTE</span>

          <span>ESC CLOSE</span>

          <span
            className="
              ml-auto
              hidden
              text-neon-green/45
              sm:inline
            "
          >
            ● SYSTEM READY
          </span>
        </div>
      </div>
    </div>
  );
}
