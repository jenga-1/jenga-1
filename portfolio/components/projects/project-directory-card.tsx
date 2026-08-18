import Link from "next/link";

import { ArrowRight } from "lucide-react";

import type { PortfolioProject } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

import { ProjectStatus } from "./project-status";

type ProjectDirectoryCardProps = {
  project: PortfolioProject;

  index: number;
};

export function ProjectDirectoryCard({
  project,
  index,
}: ProjectDirectoryCardProps) {
  const theme = PROJECT_THEMES[project.accent];

  const isLongProjectName = project.name.length >= 9;

  const titleSize = isLongProjectName
    ? `
      text-[1.85rem]
      sm:text-[2.15rem]
      xl:text-[2.35rem]
      2xl:text-[2.55rem]
    `
    : `
      text-[2rem]
      sm:text-[2.4rem]
      xl:text-[2.65rem]
      2xl:text-[2.9rem]
    `;

  const number = String(index + 1).padStart(3, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="
        group
        block

        min-w-0

        rounded-xl

        outline-none

        focus-visible:ring-2
        focus-visible:ring-neon-cyan/50
        focus-visible:ring-offset-2
        focus-visible:ring-offset-background
      "
    >
      <article
        className={`
          relative

          flex
          h-full
          min-h-75

          min-w-0

          flex-col
          overflow-hidden

          rounded-xl
          border

          bg-black/20

          p-5

          transition
          duration-500

          hover:-translate-y-1

          sm:p-6

          ${theme.border}
          ${theme.subtleGlow}
        `}
      >
        {/* AMBIENT GLOW */}

        <div
          aria-hidden
          className={`
            pointer-events-none

            absolute
            -right-16
            -top-16

            size-48

            rounded-full
            blur-[80px]

            opacity-30

            transition
            duration-500

            group-hover:opacity-60

            ${theme.background}
          `}
        />

        {/* TOP */}

        <header
          className="
            relative
            z-10

            flex
            items-start
            justify-between
            gap-4
          "
        >
          <div>
            <p
              className={`
                font-pixel
                text-lg

                ${theme.text}
              `}
            >
              {number}
            </p>

            <p
              className="
                mt-1

                font-mono
                text-[8px]
                tracking-[0.12em]
                text-white/15
              "
            >
              PROJECT MODULE
            </p>
          </div>

          <ProjectStatus status={project.status} />
        </header>

        {/* TITLE */}

        <div
          className="
    relative
    z-10

    mt-10

    min-w-0
    max-w-full
  "
        >
          <p
            className="
              font-mono
              text-[8px]
              tracking-[0.12em]
              text-white/20
            "
          >
            &gt; LOAD MODULE_
          </p>

          <h2
            className={`
    mt-3

    min-w-0
    max-w-full

    wrap-break-word

    font-pixel

    leading-[0.95]
    tracking-[-0.035em]

    ${titleSize}
    ${theme.text}
  `}
          >
            {project.name}
          </h2>

          <p
            className="
              mt-4

              max-w-lg

              font-mono
              text-xs
              leading-6
              text-white/40
            "
          >
            {project.description}
          </p>
        </div>

        {/* STACK */}

        <div
          className="
            relative
            z-10

            mt-6

            flex
            flex-wrap
            gap-2
          "
        >
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="
                  rounded-md
                  border
                  border-white/[0.07]

                  bg-white/2

                  px-2
                  py-1

                  font-mono
                  text-[8px]
                  text-white/35
                "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* FOOTER */}

        <footer
          className="
            relative
            z-10

            mt-auto
            pt-8
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              gap-4

              border-t
              border-white/6

              pt-4
            "
          >
            <div
              className="
                font-mono
                text-[8px]
                text-white/20
              "
            >
              {project.year}
              {" // "}
              {project.role.toUpperCase()}
            </div>

            <div
              className={`
                flex
                items-center
                gap-2

                font-mono
                text-[9px]

                transition-all

                group-hover:gap-3

                ${theme.text}
              `}
            >
              OPEN
              <ArrowRight
                className="
                  size-3.5

                  transition
                  group-hover:translate-x-1
                "
              />
            </div>
          </div>
        </footer>

        {/* BOTTOM SIGNAL */}

        <div
          aria-hidden
          className={`
            absolute
            bottom-0
            left-0

            h-px
            w-0

            transition-all
            duration-700

            group-hover:w-full

            ${theme.dot}
          `}
        />
      </article>
    </Link>
  );
}
