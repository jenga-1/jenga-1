import { GithubProfileCard } from "../profile/github-profile-card";

import { HeroBackground } from "./hero-background";
import { HeroContent } from "./hero-content";
import { HeroMotionShell } from "./hero-motion-shell";

export function HeroSection() {
  return (
    <section
      id="about"
      className="
        scroll-mt-20
        relative
        isolate
        overflow-hidden
        border-b
        border-white/5
      "
    >
      <HeroMotionShell>
        <HeroBackground />

        <div
          className="
            relative
            z-10
            mx-auto
            grid
            w-full
            max-w-[1800px]
            items-center
            gap-8
            px-4
            py-12
            sm:px-6
            lg:min-h-140
            lg:grid-cols-[minmax(0,1.42fr)_minmax(430px,0.95fr)]
            lg:items-center
            lg:gap-10
            lg:px-8
            lg:py-14
            xl:min-h-150
          "
        >
          <HeroContent />

          <GithubProfileCard />
        </div>
      </HeroMotionShell>
    </section>
  );
}
