type FinalTransmissionProps = {
  signature: string;

  brand: string;
  division: string;

  messages:
    readonly string[];
};

export function FinalTransmission({
  signature,
  brand,
  division,
  messages,
}: FinalTransmissionProps) {
  return (
    <footer
      className="
        relative
        mt-8
        overflow-hidden
        border-t
        border-white/6
        py-8
        text-center
      "
    >
      {/* top signal */}

      <div
        aria-hidden
        className="
          absolute
          left-1/2
          top-0
          h-px
          w-40
          -translate-x-1/2
          bg-linear-to-r
          from-transparent
          via-neon-pink/70
          to-transparent
        "
      />

      <div
        className="
          font-mono
          text-[10px]
          tracking-[0.15em]
          text-white/25
        "
      >
        {messages.join(" // ")}
      </div>

      <p
        className="
          mt-5
          font-pixel
          text-[10px]
          leading-relaxed
          text-neon-yellow
          sm:text-xs
        "
      >
        {signature}
      </p>

      <div className="mt-6">
        <p
          className="
            font-mono
            text-sm
            font-semibold
            tracking-[0.22em]
            text-neon-pink
          "
        >
          {brand}
        </p>

        <p
          className="
            mt-1
            font-mono
            text-[9px]
            tracking-[0.14em]
            text-white/30
          "
        >
          {division}
        </p>
      </div>

      <div
        className="
          mt-6
          flex
          items-center
          justify-center
          gap-2
          font-mono
          text-[9px]
          text-neon-green/60
        "
      >
        <span
          className="
            size-1.5
            rounded-full
            bg-neon-green
            shadow-[0_0_8px_rgba(0,255,156,0.8)]
            motion-safe:animate-pulse
          "
        />

        END OF TRANSMISSION_
      </div>
    </footer>
  );
}