export function RetroComputer() {
  return (
    <div
      aria-hidden
      className="
        relative
        hidden
        items-center
        justify-center
        xl:flex
      "
    >
      <div
        className="
          absolute
          size-40
          rounded-full
          bg-neon-green/5
          blur-3xl
        "
      />

      <svg
        viewBox="0 0 260 190"
        className="
          relative
          z-10
          w-full
          max-w-57.5
          overflow-visible
          text-neon-green
          drop-shadow-[0_0_8px_rgba(0,255,156,0.25)]
        "
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* monitor */}

        <rect
          x="90"
          y="25"
          width="105"
          height="78"
          rx="5"
        />

        <rect
          x="101"
          y="36"
          width="83"
          height="54"
          rx="2"
        />

        {/* smile */}

        <circle
          cx="128"
          cy="59"
          r="2"
          fill="currentColor"
          stroke="none"
        />

        <circle
          cx="158"
          cy="59"
          r="2"
          fill="currentColor"
          stroke="none"
        />

        <path
          d="M128 72 Q143 82 158 72"
        />

        {/* computer base */}

        <path
          d="
            M100 103
            H190
            L204 146
            H88
            Z
          "
        />

        <rect
          x="107"
          y="113"
          width="67"
          height="13"
          rx="2"
        />

        <circle
          cx="185"
          cy="121"
          r="3"
        />

        {/* keyboard */}

        <path
          d="
            M103 151
            H199
            L218 168
            H84
            Z
          "
        />

        <path d="M105 157 H192" />
        <path d="M98 163 H204" />

        {/* coffee */}

        <path
          d="
            M45 112
            H76
            V148
            H45
            Z
          "
        />

        <path
          d="
            M76 120
            Q91 120 91 130
            Q91 140 76 140
          "
        />

        {/* steam */}

        <path
          d="
            M53 104
            Q45 94 54 84
            Q63 74 54 64
          "
          className="
            motion-safe:animate-pulse
          "
        />

        <path
          d="
            M66 104
            Q58 94 67 84
            Q76 74 67 64
          "
          className="
            motion-safe:animate-pulse
          "
        />

        {/* floating pixels */}

        <rect
          x="216"
          y="42"
          width="5"
          height="5"
          fill="currentColor"
          stroke="none"
          className="
            opacity-70
            motion-safe:animate-pulse
          "
        />

        <rect
          x="229"
          y="69"
          width="3"
          height="3"
          fill="currentColor"
          stroke="none"
          className="
            opacity-40
            motion-safe:animate-pulse
          "
        />

        <rect
          x="76"
          y="38"
          width="4"
          height="4"
          fill="currentColor"
          stroke="none"
          className="
            opacity-50
            motion-safe:animate-pulse
          "
        />
      </svg>
    </div>
  );
}