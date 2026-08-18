type GlitchTitleProps = {
  firstLine: string;
  secondLine: string;
};

type GlitchLineProps = {
  text: string;
  variant: "pink" | "green";
  line: "first" | "second";
  className: string;
};

const variants = {
  pink: {
    base: `
      text-[#ff4da6]
      drop-shadow-[0_0_5px_rgba(255,77,166,0.95)]
      drop-shadow-[0_0_22px_rgba(255,0,255,0.35)]
    `,

    scan: `
      bg-[repeating-linear-gradient(
        to_bottom,
        #ffd5e9_0px,
        #ff8ac5_1px,
        #ff4da6_2px,
        #ff4da6_3px,
        #9d1458_4px,
        #9d1458_5px
      )]
    `,

    ghostA: "text-[#00e5ff]",
    ghostB: "text-[#ffe600]",
  },

  green: {
    base: `
      text-[#a6ff3d]
      drop-shadow-[0_0_5px_rgba(166,255,61,0.95)]
      drop-shadow-[0_0_24px_rgba(0,255,156,0.35)]
    `,

    scan: `
      bg-[repeating-linear-gradient(
        to_bottom,
        #f2ff8c_0px,
        #d8ff61_1px,
        #a6ff3d_2px,
        #a6ff3d_3px,
        #3fa819_4px,
        #3fa819_5px
      )]
    `,

    ghostA: "text-[#00e5ff]",
    ghostB: "text-[#ff00ff]",
  },
} as const;

function GlitchLine({ text, variant, line, className }: GlitchLineProps) {
  const styles = variants[variant];

  return (
    <span
      data-glitch-line={line}
      className={`
    relative
    block
    w-fit
    max-w-full
    whitespace-nowrap
    ${className}
  `}
    >
      {/* MAIN GLYPH */}
      <span
        className={`
          relative
          z-10
          block
          ${styles.base}
        `}
      >
        {text}
      </span>

      {/* CRT / PHOSPHOR TEXTURE */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          z-20
          block
          bg-clip-text
          text-transparent
          opacity-65
          mix-blend-screen

          ${styles.scan}

          motion-safe:animate-[jenga-scan_450ms_linear_infinite]
          motion-reduce:animate-none
        `}
      >
        {text}
      </span>

      {/* RGB GLITCH SLICE 01 */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          z-30

          ${styles.ghostA}

          opacity-0
          mix-blend-screen

          [clip-path:inset(10%_0_67%_0)]

          motion-safe:animate-[jenga-glitch-a_4.4s_steps(1,end)_infinite]
          motion-reduce:animate-none
        `}
      >
        {text}
      </span>

      {/* RGB GLITCH SLICE 02 */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          z-30

          ${styles.ghostB}

          opacity-0
          mix-blend-screen

          [clip-path:inset(48%_0_30%_0)]

          motion-safe:animate-[jenga-glitch-b_5.1s_steps(1,end)_infinite]
          motion-reduce:animate-none
        `}
      >
        {text}
      </span>

      {/* RGB GLITCH SLICE 03 */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          z-30

          ${styles.ghostA}

          opacity-0
          mix-blend-screen

          [clip-path:inset(76%_0_10%_0)]

          motion-safe:animate-[jenga-glitch-a_5.8s_steps(1,end)_infinite]
          [animation-delay:320ms]
          motion-reduce:animate-none
        `}
      >
        {text}
      </span>

      {/* SIGNAL STREAKS */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-[4%]
          top-[22%]
          z-40
          h-px
          w-[18%]
          bg-current
          opacity-0
          blur-[0.5px]

          motion-safe:animate-[jenga-glitch-a_5.4s_steps(1,end)_infinite]
          motion-reduce:animate-none
        "
      />

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-[-4%]
          top-[64%]
          z-40
          h-px
          w-[24%]
          bg-current
          opacity-0
          blur-[0.5px]

          motion-safe:animate-[jenga-glitch-b_6.1s_steps(1,end)_infinite]
          motion-reduce:animate-none
        "
      />
    </span>
  );
}

export function GlitchTitle({ firstLine, secondLine }: GlitchTitleProps) {
  return (
    <h1
      className="
        relative
        flex
        flex-col
        font-pixel
        uppercase
        leading-[0.9]
        tracking-[-0.04em]
      "
    >
      <GlitchLine
        text={firstLine}
        variant="pink"
        line="first"
        className="
    text-[clamp(2rem,10.5vw,3rem)]
    min-[380px]:text-[clamp(2.4rem,11vw,3.6rem)]
    sm:text-[clamp(3.2rem,10vw,5rem)]
    lg:text-[clamp(4rem,5.1vw,6.6rem)]
    xl:text-[clamp(4.4rem,4.9vw,7rem)]
  "
      />

      <GlitchLine
        text={secondLine}
        variant="green"
        line="second"
        className="
    mt-3
    text-[clamp(1.2rem,6.2vw,2rem)]
    min-[380px]:text-[clamp(1.45rem,6.8vw,2.5rem)]
    sm:text-[clamp(2.15rem,7.8vw,4rem)]
    lg:mt-4
    lg:text-[clamp(1.45rem,6.8vw,2.5rem)]
    xl:text-[clamp(3.4rem,3.55vw,5.4rem)]
  "
      />
    </h1>
  );
}
