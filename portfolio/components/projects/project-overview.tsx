import type { PortfolioProject } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

import { ProjectSectionHeading } from "./project-section-heading";

type ProjectOverviewProps = {
  project: PortfolioProject;
};

export function ProjectOverview({ project }: ProjectOverviewProps) {
  const theme = PROJECT_THEMES[project.accent];

  return (
    <section
      className="
        relative
        overflow-hidden

        rounded-2xl
        border
        border-white/[0.07]

        bg-white/[0.012]

        p-5

        sm:p-7
        lg:p-9
      "
    >
      {/* PROJECT AMBIENT COLOR */}

      <div
        aria-hidden
        className={`
          pointer-events-none
          absolute
          -left-32
          top-1/2

          size-72

          -translate-y-1/2

          rounded-full
          blur-[120px]

          ${theme.background}
        `}
      />

      {/* CRT GRID */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-0

          opacity-[0.018]

          bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]

          bg-size-[42px_42px]
        "
      />

      <div className="relative z-10">
        <ProjectSectionHeading
          number="01"
          label="PROJECT OVERVIEW"
          accent={project.accent}
          description="PROJECT CONTEXT // SYSTEM PURPOSE"
        />

        <div
          className="
            grid
            gap-8
            pt-8

            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
            lg:gap-14
            lg:pt-10
          "
        >
          {/* LARGE STATEMENT */}

          <div>
            <p
              className="
                font-mono
                text-[9px]
                tracking-[0.14em]
                text-white/20
              "
            >
              &gt; SYSTEM INTENT_
            </p>

            <h3
              className={`
                mt-4

                max-w-2xl

                font-pixel

                text-[clamp(1.7rem,5vw,3.8rem)]

                leading-[1.12]
                tracking-[-0.035em]

                ${theme.text}
              `}
            >
              {project.overview.heading}
            </h3>
          </div>

          {/* DESCRIPTION */}

          <div
            className="
              flex
              flex-col
              justify-between
              gap-8
            "
          >
            <p
              className="
                max-w-2xl

                font-mono

                text-sm
                leading-7
                text-white/45

                sm:text-[15px]
                sm:leading-8
              "
            >
              {project.overview.description}
            </p>

            <div
              className="
                grid
                grid-cols-2
                gap-px

                overflow-hidden

                rounded-lg
                border
                border-white/6

                bg-white/6
              "
            >
              <OverviewMeta
                label="MODULE"
                value={project.slug}
                accent={theme.text}
              />

              <OverviewMeta label="TYPE" value={project.role} />

              <OverviewMeta label="RELEASE" value={project.year} />

              <OverviewMeta
                label="STATE"
                value={project.status}
                accent={theme.text}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type OverviewMetaProps = {
  label: string;

  value: string;

  accent?: string;
};

function OverviewMeta({ label, value, accent = "" }: OverviewMetaProps) {
  return (
    <div
      className="
        min-w-0
        bg-background/80
        px-4
        py-4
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
        {label}
      </p>

      <p
        className={`
          mt-1.5

          truncate

          font-mono
          text-[9px]
          text-white/55

          sm:text-[10px]

          ${accent}
        `}
      >
        {value.toUpperCase()}
      </p>
    </div>
  );
}
