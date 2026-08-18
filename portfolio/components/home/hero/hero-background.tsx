export function HeroBackground() {
  return (
    <div
      aria-hidden
      className="
        pointer-events-none
        absolute
        inset-0
        -z-10
        overflow-hidden
      "
    >
      {/* ambient glow */}
      <div
        className="
          absolute
          left-[15%]
          top-[8%]
          size-180
          rounded-full
          bg-[#8338ec]/10
          blur-[140px]
        "
      />

      {/* planet */}
      <div
        data-hero-planet
        className="
          absolute
          left-[17%]
          top-[7%]
          aspect-square
          w-[min(52vw,760px)]
          rounded-full
          border
          border-[#8338ec]/30
          bg-[radial-gradient(circle_at_35%_35%,rgba(131,56,236,0.18),rgba(0,229,255,0.04)_45%,transparent_70%)]
          shadow-[inset_0_0_80px_rgba(131,56,236,0.12),0_0_90px_rgba(131,56,236,0.08)]
        "
      />

      {/* orbit */}
      <div
        data-hero-orbit
        className="
          absolute
          left-[12%]
          top-[26%]
          h-88
          w-232
          -rotate-6
          rounded-[50%]
          border
          border-[#00e5ff]/10
        "
      />

      {/* horizon glow */}
      <div
        className="
          absolute
          inset-x-0
          bottom-[18%]
          h-px
          bg-linear-to-r
          from-transparent
          via-[#00e5ff]/25
          to-transparent
        "
      />
    </div>
  );
}