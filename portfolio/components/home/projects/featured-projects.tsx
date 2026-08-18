import { ArrowRight, Star } from "lucide-react";

import { PORTFOLIO } from "@/data/portfolio";

import { ProjectCard } from "./project-card";

import Link from "next/link";

export function FeaturedProjects() {
  const projects = PORTFOLIO.projects.filter((project) => project.featured);

  return (
    <section
      id="work"
      className="
        scroll-mt-20
        min-w-0
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-surface/70
        p-4
        sm:p-5
      "
    >
      <header
        className="
          mb-5
          flex
          items-center
          justify-between
          gap-4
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
          <Star className="size-4" />
          FEATURED PROJECTS
        </div>

        <Link
          href="/projects"
          className="
    group

    inline-flex
    items-center
    gap-2

    font-mono
    text-[10px]
    text-neon-pink

    transition-all

    hover:gap-3
  "
        >
          View all projects
          <ArrowRight className="size-3.5" />
        </Link>
      </header>

      <div
        className="
    grid
    min-w-0
    auto-cols-[100%]
    grid-flow-col

    gap-3

    overflow-x-auto
    overscroll-x-contain

    pb-3

    scroll-smooth
    snap-x
    snap-mandatory

    scrollbar-none
    [&::-webkit-scrollbar]:hidden

    md:auto-cols-auto
    md:grid-flow-row
    md:grid-cols-3
    md:overflow-visible
    md:pb-0

    xl:grid-cols-[0.95fr_1.1fr_0.95fr]
  "
      >
        {projects.map((project) => (
          <div
            key={project.slug}
            data-project-card
            className="min-w-0 w-full snap-start"
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}
