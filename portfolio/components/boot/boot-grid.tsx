export function BootGrid() {
  return (
    <div
      aria-hidden
      className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
      "
    >
      {/* PLANET */}

      <div
        data-boot-orbit
        className="
          absolute
          left-[17%]
          top-[6%]

          aspect-square
          w-[min(68vw,860px)]

          rounded-full
          border
          border-neon-purple/35

          bg-[radial-gradient(circle_at_40%_35%,rgba(131,56,236,0.09),rgba(0,229,255,0.025)_45%,transparent_70%)]

          shadow-[inset_0_0_100px_rgba(131,56,236,0.08),0_0_70px_rgba(131,56,236,0.07)]
        "
      />

      {/* PLANET RING */}

      <div
        data-boot-ring
        className="
          absolute
          left-[9%]
          top-[39%]

          h-60
          w-272

          -rotate-6

          rounded-[50%]
          border
          border-neon-pink/35

          shadow-[0_0_18px_rgba(255,0,255,0.08)]
        "
      />

      {/* CYAN ORBIT */}

      <div
        className="
          absolute
          left-[18%]
          top-[27%]

          h-100
          w-232

          rotate-58

          rounded-[50%]
          border
          border-neon-cyan/10
        "
      />

      {/* HORIZON */}

      <div
        className="
          absolute
          inset-x-0
          top-[54%]

          h-px

          bg-linear-to-r
          from-neon-pink/15
          via-neon-cyan/40
          to-neon-purple/20
        "
      />

      {/* PERSPECTIVE GRID */}

      <div
        data-boot-grid
        className="
          absolute
          bottom-[-38%]
          left-[-15%]

          h-[85%]
          w-[130%]

          origin-top

          bg-[linear-gradient(rgba(0,229,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,255,0.13)_1px,transparent_1px)]

          bg-size-[72px_72px]

          transform-[perspective(700px)_rotateX(62deg)]

          opacity-35
        "
      />

      {/* SIGNAL LINES */}

      <div
        className="
          absolute
          inset-x-0
          top-[56%]
          h-px
          bg-neon-cyan/10
        "
      />

      <div
        className="
          absolute
          inset-x-0
          top-[58%]
          h-px
          bg-neon-pink/10
        "
      />
    </div>
  );
}
