import { PORTFOLIO } from "@/data/portfolio";

import { RetroComputer } from "./retro-computer";

import { SystemMetrics } from "./system-metrics";

import { TerminalSequence } from "./terminal-sequence";

export function TerminalStatus() {
  const terminal = PORTFOLIO.terminal;

  return (
    <section
      id="terminal"
      className="
    scroll-mt-20

    relative

    flex

    min-w-0
    w-full
    max-w-full

    h-full
    min-h-82.5

    flex-col

    overflow-hidden

    rounded-2xl
    border
    border-neon-green/30

    bg-[#020604]

    shadow-[0_0_35px_rgba(0,255,156,0.035)]
  "
    >
      {/* CRT scanlines */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-0
          z-20
          bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(0,255,156,0.025)_4px)]
        "
      />

      {/* ambient glow */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          right-[10%]
          top-[20%]
          size-52
          rounded-full
          bg-neon-green/2.5
          blur-3xl
        "
      />

      {/* Header */}

      <header
        className="
          relative
          z-30
          flex
          items-center
          justify-between
          border-b
          border-neon-green/20
          px-4
          py-3
        "
      >
        <h2
          className="
            font-mono
            text-xs
            font-semibold
            text-neon-green
            sm:text-sm
          "
        >
          TERMINAL // STATUS
        </h2>

        <div className="flex gap-1.5">
          <span
            className="
              size-2
              rounded-full
              bg-neon-green
              shadow-[0_0_8px_rgba(0,255,156,0.7)]
            "
          />

          <span
            className="
              size-2
              rounded-full
              bg-neon-yellow
            "
          />

          <span
            className="
              size-2
              rounded-full
              bg-neon-pink
            "
          />
        </div>
      </header>

      {/* terminal body */}

      <div
        className="
    relative
    z-10

    grid
    min-w-0
    grid-cols-[minmax(0,1fr)]

    flex-1

    gap-6

    p-4

    sm:p-5

    xl:grid-cols-[minmax(0,1.25fr)_minmax(150px,0.75fr)]
  "
      >
        <TerminalSequence
          user={terminal.user}
          hostname={terminal.hostname}
          commands={terminal.commands}
        />

        <RetroComputer />
      </div>

      {/* metrics */}

      <div className="relative z-30">
        <SystemMetrics metrics={terminal.metrics} />
      </div>
    </section>
  );
}
