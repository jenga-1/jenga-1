import { PORTFOLIO } from "@/data/portfolio";

import { BootCommand } from "./boot-command";
import { GlitchTitle } from "./glitch-title";
import { HeroActions } from "./hero-actions";

export function HeroContent() {
  const { identity, hero } = PORTFOLIO;

  return (
    <div
      className="
    relative
    z-10
    flex
    min-w-0
    max-w-full
    flex-col
    items-start
    lg:pr-6
  "
    >
      <BootCommand command={hero.bootCommand} />

      <GlitchTitle
        firstLine={hero.title.firstLine}
        secondLine={hero.title.secondLine}
      />

      <p
        data-hero-role
        className="
    mt-7
    max-w-full
    font-mono
    text-base
    leading-relaxed
    tracking-tight
    text-neon-cyan
    sm:text-lg
    lg:mt-8
    lg:text-xl
  "
      >
        <span>{identity.transition.from}</span>

        <span className="mx-2 text-neon-pink">→</span>

        <span>{identity.transition.to}</span>
      </p>

      <p
        data-hero-tagline
        className="
          mt-4
          max-w-xl
          font-mono
          text-sm
          leading-relaxed
          text-white/60
          sm:text-base
          lg:text-lg
        "
      >
        {identity.tagline}

        <span
          aria-hidden="true"
          className="
            ml-1.5
            inline-block
            h-[1em]
            w-[0.45em]
            translate-y-[0.12em]
            bg-neon-green
            animate-pulse
          "
        />
      </p>

      <HeroActions actions={hero.actions} />
    </div>
  );
}
