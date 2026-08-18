import Link from "next/link";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

import type { PortfolioProject } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

import { ProjectStatus } from "./project-status";

type ProjectHeroProps = {
  project: PortfolioProject;

  projectNumber: string;
};

export function ProjectHero({ project, projectNumber }: ProjectHeroProps) {
  const theme = PROJECT_THEMES[project.accent];

  const hasWebsite = Boolean(project.links.website);

  const hasGithub = Boolean(project.links.github);

  const isLongProjectName = project.name.length >= 9;

  const projectNameSize = isLongProjectName
    ? `
      text-[2.25rem]
      min-[390px]:text-[2.5rem]
      sm:text-[3.75rem]
      lg:text-[4.5rem]
      xl:text-[5.25rem]
    `
    : `
      text-[3rem]
      sm:text-[4.75rem]
      lg:text-[6rem]
      xl:text-[7rem]
    `;
  return (
    <section
      className="
        relative
        overflow-hidden
        border-b
        border-white/6
      "
    >
      {/* AMBIENT PROJECT COLOR */}

      <div
        aria-hidden
        className={`
          pointer-events-none
          absolute
          -left-40
          top-20
          size-136
          rounded-full
          blur-[140px]
          ${theme.background}
        `}
      />

      {/* CYAN SYSTEM LIGHT */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -right-60
          top-0
          size-128
          rounded-full
          bg-neon-cyan/2.5
          blur-[150px]
        "
      />

      {/* GRID */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)]
          bg-size-[70px_70px]
        "
      />

      <div
        className="
    relative
    z-10

    mx-auto
    w-full
    max-w-375

    px-3.5
    pb-12
    pt-6

    min-[390px]:px-4

    sm:px-6
    sm:pb-16

    lg:px-8
    lg:pb-20
  "
      >
        {/* MODULE HEADER */}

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
              text-[10px]
              text-white/40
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

          <div
            className="
              hidden
              font-mono
              text-[9px]
              tracking-[0.12em]
              text-white/20
              sm:block
            "
          >
            PROJECT MODULE // {projectNumber}
          </div>

          <div
            className="
              flex
              items-center
              gap-2
              font-mono
              text-[9px]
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

        {/* HERO GRID */}

        <div
          className="
    grid
    min-w-0
    grid-cols-[minmax(0,1fr)]
    gap-10
    pt-10

    lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]
    lg:items-center
    lg:gap-14
    lg:pt-14
  "
        >
          {/* LEFT */}

          <div className="min-w-0">
            <div
              className="
                flex
                flex-wrap
                items-center
                gap-3
              "
            >
              <span
                className={`
                  font-mono
                  text-[10px]
                  ${theme.text}
                `}
              >
                PROJECT // {projectNumber}
              </span>

              <span className="text-white/15">/</span>

              <ProjectStatus status={project.status} />
            </div>

            {/* NAME */}

            <h1
              className={`
    mt-6
    min-w-0
    max-w-full

    font-pixel

    leading-[0.9]
    tracking-[-0.055em]

    text-white

    ${projectNameSize}
  `}
            >
              {project.name}
            </h1>

            {/* OVERVIEW HEADING */}

            <p
              className={`
    mt-5
    min-w-0
    max-w-full

    font-mono

    text-base
    leading-relaxed

    sm:max-w-3xl
    sm:text-xl
    sm:leading-tight

    lg:text-2xl

    ${theme.text}
  `}
            >
              {project.overview.heading}
            </p>

            {/* TAGLINE */}

            <p
              className="
    mt-5

    min-w-0
    max-w-full

    whitespace-normal
    wrap-break-word

    font-mono

    text-xs
    leading-6
    text-white/45

    sm:max-w-2xl
    sm:text-base
    sm:leading-7
  "
            >
              {project.tagline}
            </p>

            {/* ACTIONS */}

            {(hasWebsite || hasGithub) && (
              <div
                className="
                  mt-7
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {hasWebsite && (
                  <a
                    href={project.links.website}
                    target="_blank"
                    rel="noreferrer"
                    className={`
                      inline-flex
                      items-center
                      gap-2
                      rounded-lg
                      border
                      px-4
                      py-3
                      font-mono
                      text-[10px]
                      transition
                      ${theme.text}
                      ${theme.strongBorder}
                      ${theme.background}
                      hover:-translate-y-0.5
                      ${theme.subtleGlow}
                    `}
                  >
                    VIEW PROJECT
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}

                {hasGithub && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-lg
                      border
                      border-white/10
                      bg-white/2
                      px-4
                      py-3
                      font-mono
                      text-[10px]
                      text-white/45
                      transition
                      hover:border-white/20
                      hover:text-white
                    "
                  >
                    <SiGithub className="size-3.5" />
                    SOURCE
                  </a>
                )}
              </div>
            )}

            {/* METADATA */}

            <div
              className="
    mt-9
    grid
    min-w-0
    max-w-2xl
    grid-cols-2

    border-y
    border-white/6

    sm:grid-cols-3
  "
            >
              <ProjectMeta label="ROLE" value={project.role} />

              <ProjectMeta label="YEAR" value={project.year} />

              <ProjectMeta
                label="STATUS"
                value={project.status}
                accent={theme.text}
                className="
                  col-span-2
                  border-t
                  border-white/6
                  sm:col-span-1
                  sm:border-t-0
                "
              />
            </div>

            {/* STACK */}

            <div
              className="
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
                      border-white/8
                      bg-white/2
                      px-2.5
                      py-1.5
                      font-mono
                      text-[9px]
                      text-white/40
                    "
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT // PROJECT DISPLAY */}

          <ProjectDisplay project={project} projectNumber={projectNumber} />
        </div>
      </div>
    </section>
  );
}

/*
 * Internal presentational components.
 *
 * They stay here for now because they
 * belong exclusively to ProjectHero.
 */

type ProjectMetaProps = {
  label: string;
  value: string;

  accent?: string;

  className?: string;
};

function ProjectMeta({
  label,
  value,
  accent = "",
  className = "",
}: ProjectMetaProps) {
  return (
    <div
      className={`
        min-w-0
        px-3
        py-4
        first:pl-0
        ${className}
      `}
    >
      <p
        className="
          font-mono
          text-[8px]
          tracking-[0.12em]
          text-white/20
        "
      >
        {label}
      </p>

      <p
        className={`
    mt-1

    wrap-break-word

    font-mono
    text-[9px]
    leading-4
    text-white/60

    sm:text-xs

    ${accent}
  `}
      >
        {value.toUpperCase()}
      </p>
    </div>
  );
}

type ProjectDisplayProps = {
  project: PortfolioProject;

  projectNumber: string;
};

function ProjectDisplay({ project, projectNumber }: ProjectDisplayProps) {
  const theme = PROJECT_THEMES[project.accent];

  const initial = project.name.charAt(0).toUpperCase();

  return (
    <div
      className={`
    relative

    min-h-80
    min-w-0
    w-full
    max-w-full

    overflow-hidden

    rounded-2xl
    border

    bg-black/25

    p-5

    sm:min-h-97.5
    sm:p-6

    ${theme.border}
    ${theme.glow}
  `}
    >
      {/* glow */}

      <div
        aria-hidden
        className={`
          absolute
          left-1/2
          top-1/2
          size-72
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[100px]
          ${theme.background}
        `}
      />

      {/* scanlines */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-30
          bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_4px,rgba(255,255,255,0.018)_5px)]
        "
      />

      {/* header */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          font-mono
          text-[8px]
        "
      >
        <span className="text-white/20">DISPLAY // {projectNumber}</span>

        <div className="flex gap-1.5">
          <span className="size-1.5 rounded-full bg-neon-pink/70" />
          <span className="size-1.5 rounded-full bg-neon-yellow/70" />
          <span className="size-1.5 rounded-full bg-neon-green/70" />
        </div>
      </div>

      {/* center */}

      <div
        className="
          relative
          z-10
          flex
          min-h-58.75
          flex-col
          items-center
          justify-center
          sm:min-h-75
        "
      >
        <div
          className={`
            grid
            size-24
            place-items-center
            rounded-2xl
            border
            font-pixel
            text-5xl
            sm:size-28
            sm:text-6xl
            ${theme.text}
            ${theme.strongBorder}
            ${theme.background}
            ${theme.glow}
          `}
        >
          {initial}
        </div>

        <p
          className={`
    mt-6

    max-w-full

    text-center

    font-pixel

    text-[10px]
    tracking-wider

    min-[390px]:text-xs
    sm:text-base

    ${theme.text}
  `}
        >
          {project.name.toUpperCase()}_OS
        </p>

        <p
          className="
            mt-2
            font-mono
            text-[8px]
            tracking-[0.15em]
            text-white/20
          "
        >
          PROJECT MODULE
        </p>
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          border-t
          border-white/6
          pt-3
          font-mono
          text-[8px]
        "
      >
        <span className={theme.text}>● MODULE RUNNING</span>

        <span className="text-white/20">JENGA_OS</span>
      </div>
    </div>
  );
}
