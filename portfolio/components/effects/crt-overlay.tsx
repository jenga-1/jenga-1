export function CrtOverlay() {
  return (
    <div
      aria-hidden
      className="
        pointer-events-none
        fixed
        inset-0
        z-100
      "
    >
      {/* Scanlines */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.13]
          bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(255,255,255,0.025)_4px)]
        "
      />

      {/* Vignette */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.35)_100%)]
        "
      />

      {/* very subtle top glow */}

      <div
        className="
          absolute
          inset-x-0
          top-0
          h-32
          bg-linear-to-b
          from-white/[0.012]
          to-transparent
        "
      />
    </div>
  );
}