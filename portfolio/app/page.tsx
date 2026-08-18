import { Navbar } from "@/components/layout/navbar/navbar";

import { HeroSection } from "@/components/home/hero/hero-section";
import { TechLoadout } from "@/components/home/tech/tech-loadout";
import { FeaturedProjects } from "@/components/home/projects/featured-projects";
import { TerminalStatus } from "@/components/home/terminal/terminal-status";
import { ContactSection } from "@/components/home/contact/contact-section";

import { AmbientBackground } from "@/components/effects/ambient-background";
import { AmbientMotion } from "@/components/effects/ambient-motion";
import { CrtOverlay } from "@/components/effects/crt-overlay";
import { SectionReveal } from "@/components/effects/section-reveal";
import { BootScreen } from "@/components/boot/boot-screen";

export default function HomePage() {
  return (
    <>
      <BootScreen />
      <AmbientMotion>
        <div
          className="
          relative
          min-h-screen
          overflow-x-clip
          bg-background
          text-foreground
        "
        >
          <AmbientBackground />

          <CrtOverlay />

          <div className="relative z-10">
            <Navbar />

            <main>
              <HeroSection />

              <div
                className="
                mx-auto
                w-full
                max-w-[1800px]
                space-y-4
                px-4
                pb-8
                sm:px-6
                lg:px-8
              "
              >
                <SectionReveal>
                  <TechLoadout />
                </SectionReveal>

                <section
                  className="
                  grid
                  min-w-0
                  grid-cols-[minmax(0,1fr)]
                  gap-4

                  lg:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)]"
                >
                  <SectionReveal direction="left">
                    <FeaturedProjects />
                  </SectionReveal>

                  <SectionReveal direction="right">
                    <TerminalStatus />
                  </SectionReveal>
                </section>

                <SectionReveal>
                  <ContactSection />
                </SectionReveal>
              </div>
            </main>
          </div>
        </div>
      </AmbientMotion>
    </>
  );
}
