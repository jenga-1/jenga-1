type BootProgressProps = {
  progress: number;
};

const SEGMENTS = 16;

export function BootProgress({ progress }: BootProgressProps) {
  return (
    <div
      className="
        grid
        grid-cols-[minmax(0,1fr)_auto]
        items-center
        gap-4
        sm:gap-6
      "
    >
      <div
        className="
          relative
          h-11
          overflow-hidden
          border
          border-neon-green/35
          bg-black/35

          shadow-[0_0_30px_rgba(0,255,156,0.08)]

          sm:h-14
          lg:h-18
        "
      >
        {/* ACTIVE PROGRESS */}

        <div
          className="
            absolute
            inset-0
            origin-left
            bg-neon-green

            shadow-[0_0_30px_rgba(0,255,156,0.45)]

            will-change-transform
          "
          style={{
            transform: `scaleX(${progress / 100})`,
          }}
        />

        {/* PHOSPHOR HIGHLIGHT */}

        <div
          aria-hidden
          className="
            absolute
            inset-x-0
            top-0
            h-1/2
            bg-linear-to-b
            from-white/15
            to-transparent
          "
        />

        {/* SEGMENTS */}

        <div
          aria-hidden
          className="
            absolute
            inset-0
            grid

            grid-cols-16
          "
        >
          {Array.from({
            length: SEGMENTS,
          }).map((_, index) => (
            <span
              key={index}
              className="
                border-r
                border-black/40
                last:border-r-0
              "
            />
          ))}
        </div>

        {/* CRT */}

        <div
          aria-hidden
          className="
            pointer-events-none
            absolute
            inset-0

            bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(0,0,0,0.22)_4px)]
          "
        />
      </div>

      <span
        className="
          min-w-19
          text-right
          font-pixel
          text-2xl
          text-neon-green

          drop-shadow-[0_0_12px_rgba(0,255,156,0.5)]

          sm:text-3xl
          lg:min-w-27.5
          lg:text-5xl
        "
      >
        {progress}%
      </span>
    </div>
  );
}
