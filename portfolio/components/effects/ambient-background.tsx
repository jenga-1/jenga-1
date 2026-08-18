export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="
        pointer-events-none
        fixed
        inset-0
        z-0
        overflow-hidden
      "
    >
      {/* Purple ambient light */}

      <div
        data-ambient-orb="purple"
        className="
          absolute
          -left-48
          top-[20%]
          size-144
          rounded-full
          bg-neon-purple/4.5
          blur-[130px]
          will-change-transform
        "
      />

      {/* Cyan ambient light */}

      <div
        data-ambient-orb="cyan"
        className="
          absolute
          -right-52
          top-[45%]
          size-128
          rounded-full
          bg-neon-cyan/[0.035]
          blur-[130px]
          will-change-transform
        "
      />

      {/* Pink bottom glow */}

      <div
        data-ambient-orb="pink"
        className="
          absolute
          -bottom-72
          left-[35%]
          size-152
          rounded-full
          bg-neon-pink/3
          blur-[150px]
          will-change-transform
        "
      />

      {/* Extremely subtle grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          bg-[linear-gradient(rgba(0,229,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.22)_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      {/* Vertical system line */}

      <div
        className="
          absolute
          left-[7%]
          top-0
          h-full
          w-px
          bg-linear-to-b
          from-transparent
          via-neon-purple/6
          to-transparent
        "
      />

      {/* Horizontal system line */}

      <div
        className="
          absolute
          left-0
          top-[62%]
          h-px
          w-full
          bg-linear-to-r
          from-transparent
          via-neon-cyan/5
          to-transparent
        "
      />
    </div>
  );
}