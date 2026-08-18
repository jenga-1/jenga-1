import Link from "next/link";

import { ArrowLeft, Database } from "lucide-react";

import type { PortfolioProject } from "@/types/portfolio";

import { ProjectDirectoryCard } from "./project-directory-card";

type ProjectsDirectoryProps = {
  projects: readonly PortfolioProject[];
};

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <main
      className="
        relative

        min-h-screen

        overflow-x-clip

        bg-background
        text-foreground
      "
    >
      {/* AMBIENT GLOW */}

      <div
        aria-hidden
        className="
          pointer-events-none

          absolute
          -left-60
          top-20

          size-136

          rounded-full

          bg-neon-purple/4

          blur-[150px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none

          absolute
          -right-60
          top-80

          size-136

          rounded-full

          bg-neon-cyan/2.5

          blur-[150px]
        "
      />

      <div
        className="
          relative
          z-10

          mx-auto

          w-full
          max-w-375

          px-4
          pb-20
          pt-6

          sm:px-6

          lg:px-8
        "
      >
        {/* SYSTEM HEADER */}

        <header
          className="
            flex
            items-center
            justify-between
            gap-4

            border-b
            border-white/6

            pb-4
          "
        >
          <Link
            href="/"
            className="
              group

              inline-flex
              items-center
              gap-2

              font-mono
              text-[9px]
              text-white/35

              transition

              hover:text-neon-cyan
            "
          >
            <ArrowLeft
              className="
                size-3.5

                transition

                group-hover:-translate-x-1
              "
            />
            BACK TO SYSTEM
          </Link>

          <p
            className="
              hidden

              font-mono
              text-[8px]
              tracking-[0.12em]
              text-white/15

              sm:block
            "
          >
            JENGA_OS // PROJECT DATABASE
          </p>

          <div
            className="
              flex
              items-center
              gap-2

              font-mono
              text-[8px]
              text-neon-green
            "
          >
            <span
              className="
                size-1.5

                rounded-full
                bg-neon-green

                shadow-[0_0_8px_rgba(0,255,156,0.8)]
              "
            />
            ONLINE
          </div>
        </header>

        {/* HERO */}

        <section
          className="
            border-b
            border-white/6

            py-14

            sm:py-18
            lg:py-24
          "
        >
          <div
            className="
              grid
              min-w-0

              gap-10

              lg:grid-cols-[minmax(0,1fr)_auto]
              lg:items-end
            "
          >
            <div className="min-w-0">
              <div
                className="
                  flex
                  items-center
                  gap-2

                  font-mono
                  text-[9px]
                  text-neon-cyan
                "
              >
                <Database className="size-3.5" />
                PROJECT DATABASE // {projectCount} MODULES
              </div>

              <h1
                className="
                  mt-6

                  max-w-5xl

                  font-pixel

                  text-[clamp(2.4rem,9vw,7rem)]

                  leading-[0.92]
                  tracking-[-0.04em]

                  text-white
                "
              >
                ALL
                <br />
                <span className="text-neon-pink">PROJECTS_</span>
              </h1>

              <p
                className="
                  mt-7

                  max-w-2xl

                  font-mono
                  text-xs
                  leading-6
                  text-white/40

                  sm:text-sm
                  sm:leading-7
                "
              >
                Experiments, applications and systems built inside JENGA LABS.
              </p>
            </div>

            <div
              className="
                font-mono
                text-[8px]
                leading-5
                text-white/15

                lg:text-right
              "
            >
              <p>STATUS // ACTIVE</p>

              <p>MODULES // {projectCount}</p>

              <p>MODE // BUILDING</p>
            </div>
          </div>
        </section>

        {/* DIRECTORY */}

        <section className="pt-8">
          <div
            className="
              mb-5

              flex
              items-center
              justify-between
              gap-4

              border-b
              border-white/6

              pb-4
            "
          >
            <p
              className="
                font-mono
                text-[9px]
                text-neon-pink
              "
            >
              &gt; AVAILABLE MODULES_
            </p>

            <p
              className="
                font-mono
                text-[8px]
                text-white/15
              "
            >
              SELECT TO LOAD
            </p>
          </div>

          <div
            className="
              grid
              min-w-0

              gap-4

              md:grid-cols-2

              xl:grid-cols-3
            "
          >
            {projects.map((project, index) => (
              <ProjectDirectoryCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* END */}

        <footer
          className="
            mt-16

            border-t
            border-white/6

            pt-6

            text-center
          "
        >
          <p
            className="
              font-mono
              text-[8px]
              tracking-[0.12em]
              text-white/15
            "
          >
            JENGA LABS // PROJECT DATABASE // END OF INDEX_
          </p>
        </footer>
      </div>
    </main>
  );
}
