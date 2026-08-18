import { ChevronLeft, ChevronRight, Code2 } from "lucide-react";

import { PORTFOLIO } from "@/data/portfolio";

import { TechMarquee } from "./tech-marquee";

export function TechLoadout() {
  return (
    <section
      id="stack"
      className="
        scroll-mt-20
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-surface/80
        px-4
        py-5
        sm:px-5
      "
    >
      <header
        className="
          mb-4
          flex
          items-center
          justify-between
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
            font-mono
            text-xs
            font-semibold
            text-neon-pink
            sm:text-sm
          "
        >
          <Code2 className="size-4" />
          TECH LOADOUT
        </div>
      </header>

      <TechMarquee technologies={PORTFOLIO.tech} />
    </section>
  );
}
