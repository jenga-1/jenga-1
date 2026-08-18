"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { TerminalCommand } from "./terminal-command";

gsap.registerPlugin(useGSAP);

type TerminalCommandData = {
  command: string;

  type: "result" | "checklist";

  output: readonly string[];
};

type TerminalSequenceProps = {
  user: string;
  hostname: string;

  commands: readonly TerminalCommandData[];
};

export function TerminalSequence({
  user,
  hostname,
  commands,
}: TerminalSequenceProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;

      if (!root) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        return;
      }

      const blocks = root.querySelectorAll<HTMLElement>(
        "[data-terminal-block]",
      );

      /*
       * Hide animated content before the sequence.
       */

      blocks.forEach((block) => {
        const command = block.querySelector<HTMLElement>(
          "[data-terminal-command]",
        );

        const outputLines = block.querySelectorAll<HTMLElement>(
          "[data-terminal-output-line]",
        );

        if (command) {
          command.textContent = "";
        }

        outputLines.forEach((line) => {
          line.style.opacity = "0";
          line.style.transform = "translateY(4px)";
        });
      });

      const timeline = gsap.timeline({
        paused: true,
      });

      /*
       * Helper: write text character by character.
       */

      const typeText = (element: HTMLElement, text: string) => {
        const state = {
          progress: 0,
        };

        const duration = Math.max(0.25, text.length * 0.025);

        timeline.to(state, {
          progress: 1,
          duration,
          ease: "none",

          onUpdate: () => {
            const characters = Math.round(state.progress * text.length);

            element.textContent = text.slice(0, characters);
          },
        });
      };

      /*
       * Build complete terminal timeline.
       */

      blocks.forEach((block, blockIndex) => {
        const command = block.querySelector<HTMLElement>(
          "[data-terminal-command]",
        );

        const outputLines = block.querySelectorAll<HTMLElement>(
          "[data-terminal-output-line]",
        );

        if (!command) {
          return;
        }

        const commandText = command.dataset.text ?? "";

        typeText(command, commandText);

        timeline.to(
          {},
          {
            duration: 0.18,
          },
        );

        outputLines.forEach((line) => {
          timeline.to(
            line,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.18,
              ease: "power2.out",
            },
            "+=0.04",
          );
        });

        if (blockIndex < blocks.length - 1) {
          timeline.to(
            {},
            {
              duration: 0.45,
            },
          );
        }
      });

      /*
       * Start only when terminal enters viewport.
       */

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }

          timeline.play();

          observer.disconnect();
        },
        {
          threshold: 0.35,
        },
      );

      observer.observe(root);

      return () => {
        observer.disconnect();

        timeline.kill();
      };
    },
    {
      scope,
    },
  );

  return (
    <div
      ref={scope}
      className="
    min-w-0
    w-full
    max-w-full

    space-y-5

    overflow-hidden

    font-mono
    text-[11px]
    leading-5

    sm:text-sm
    sm:leading-6
  "
    >
      {commands.map((command, index) => (
        <TerminalCommand
          key={command.command}
          user={user}
          hostname={hostname}
          index={index}
          {...command}
        />
      ))}

      {/* persistent prompt */}

      <div
        className="
    flex
    min-w-0
    flex-wrap
    items-center
  "
      >
        <span className="text-white/45">
          {user}@{hostname}:~$
        </span>

        <span
          aria-hidden
          className="
            ml-2
            inline-block
            h-[1em]
            w-[0.5em]
            bg-neon-green
            shadow-[0_0_8px_rgba(0,255,156,0.8)]
            motion-safe:animate-pulse
          "
        />
      </div>
    </div>
  );
}
