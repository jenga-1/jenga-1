import type { PortfolioProject } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

import { ProjectSectionHeading } from "./project-section-heading";

type ProjectArchitectureProps = {
  project: PortfolioProject;
};

export function ProjectArchitecture({ project }: ProjectArchitectureProps) {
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
      {/* AMBIENT GLOW */}

      <div
        aria-hidden
        className={`
          pointer-events-none

          absolute
          left-1/2
          top-1/2

          size-128

          -translate-x-1/2
          -translate-y-1/2

          rounded-full
          blur-[150px]

          opacity-40

          ${theme.background}
        `}
      />

      {/* GRID */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          inset-0

          opacity-[0.02]

          bg-[linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)]

          bg-size-[46px_46px]
        "
      />

      <div className="relative z-10">
        <ProjectSectionHeading
          number="03"
          label="SYSTEM ARCHITECTURE"
          accent={project.accent}
          description="DATA FLOW // MODULE RELATIONSHIPS"
        />

        {/* INTRO */}

        <div
          className="
            grid
            gap-5
            pt-7

            lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]
            lg:items-end
            lg:gap-12
          "
        >
          <div>
            <p
              className="
                font-mono
                text-[9px]
                tracking-[0.14em]
                text-white/20
              "
            >
              &gt; ARCHITECTURE MAP_
            </p>

            <h3
              className={`
                mt-4

                max-w-2xl

                font-pixel

                text-[clamp(1.65rem,4.5vw,3.4rem)]

                leading-[1.1]
                tracking-[-0.04em]

                ${theme.text}
              `}
            >
              {project.architecture.heading}
            </h3>
          </div>

          <p
            className="
              max-w-2xl

              font-mono
              text-xs
              leading-6
              text-white/35

              sm:text-sm
              sm:leading-7
            "
          >
            {project.architecture.description}
          </p>
        </div>

        {/* SYSTEM MAP */}

        <div
          className="
            mt-9

            rounded-xl
            border
            border-white/6

            bg-black/25

            p-4

            sm:p-5
            lg:p-6
          "
        >
          {/* MAP HEADER */}

          <div
            className="
              flex
              items-center
              justify-between
              gap-4

              border-b
              border-white/6

              pb-3

              font-mono
              text-[8px]
            "
          >
            <span className="text-white/20">
              SYSTEM_FLOW // {project.slug.toUpperCase()}
            </span>

            <span className={theme.text}>● SIGNAL ACTIVE</span>
          </div>

          {/* FLOW */}

          <div
            className="
              mt-6

              flex
              min-w-0
              flex-col

              lg:flex-row
              lg:items-stretch
            "
          >
            {project.architecture.stages.map((stage, index) => {
              const isLast = index === project.architecture.stages.length - 1;

              return (
                <div
                  key={`${stage.label}-${index}`}
                  className="
                      contents
                    "
                >
                  <ArchitectureStage
                    index={index}
                    label={stage.label}
                    items={stage.items}
                    accent={project.accent}
                  />

                  {!isLast && <ArchitectureConnector accent={project.accent} />}
                </div>
              );
            })}
          </div>

          {/* FOOTER */}

          <div
            className="
              mt-6

              flex
              items-center
              justify-between
              gap-4

              border-t
              border-white/6

              pt-3

              font-mono
              text-[8px]
            "
          >
            <span className="text-white/15">JENGA_OS // ARCHITECTURE</span>

            <span className="text-white/20">
              {project.architecture.stages.length} STAGES
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
type ArchitectureStageProps = {
  index: number;

  label: string;

  items: readonly string[];

  accent: PortfolioProject["accent"];
};

function ArchitectureStage({
  index,
  label,
  items,
  accent,
}: ArchitectureStageProps) {
  const theme = PROJECT_THEMES[accent];

  return (
    <article
      className={`
        group

        relative

        min-w-0
        flex-1

        overflow-hidden

        rounded-lg
        border

        bg-black/30

        p-4

        transition
        duration-300

        ${theme.border}

        hover:-translate-y-0.5
      `}
    >
      {/* HOVER GLOW */}

      <div
        aria-hidden
        className={`
          pointer-events-none

          absolute
          -right-10
          -top-10

          size-28

          rounded-full
          blur-[55px]

          opacity-0

          transition
          duration-500

          group-hover:opacity-100

          ${theme.background}
        `}
      />

      <div
        className="
          relative
          z-10
        "
      >
        {/* INDEX */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-3
          "
        >
          <span
            className={`
              font-pixel
              text-sm

              ${theme.text}
            `}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            className="
              font-mono
              text-[7px]
              tracking-widest
              text-white/15
            "
          >
            STAGE
          </span>
        </div>

        {/* LABEL */}

        <h4
          className="
            mt-5

            font-mono
            text-[10px]
            font-semibold
            tracking-[0.08em]
            text-white/65

            sm:text-xs
          "
        >
          {label}
        </h4>

        {/* ITEMS */}

        <div
          className="
            mt-4
            flex
            flex-wrap
            gap-1.5
          "
        >
          {items.map((item) => (
            <span
              key={item}
              className="
                  rounded-md
                  border
                  border-white/[0.07]

                  bg-white/2

                  px-2
                  py-1.5

                  font-mono
                  text-[8px]
                  text-white/35
                "
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* BOTTOM SIGNAL */}

      <div
        aria-hidden
        className={`
          absolute
          bottom-0
          left-0

          h-px
          w-full

          opacity-40

          ${theme.dot}
        `}
      />
    </article>
  );
}
type ArchitectureConnectorProps = {
  accent: PortfolioProject["accent"];
};

function ArchitectureConnector({ accent }: ArchitectureConnectorProps) {
  const theme = PROJECT_THEMES[accent];

  return (
    <div
      aria-hidden
      className="
        relative
        flex
        shrink-0
        items-center
        justify-center

        py-2

        lg:w-8
        lg:py-0
      "
    >
      {/* MOBILE LINE */}

      <div
        className={`
          h-7
          w-px

          opacity-25

          lg:hidden

          ${theme.dot}
        `}
      />

      {/* MOBILE SIGNAL */}

      <div
        className={`
          absolute

          size-1.5
          rounded-full

          motion-safe:animate-pulse

          lg:hidden

          ${theme.dot}
        `}
      />

      {/* DESKTOP LINE */}

      <div
        className={`
          hidden

          h-px
          w-full

          opacity-25

          lg:block

          ${theme.dot}
        `}
      />

      {/* DESKTOP SIGNAL */}

      <div
        className={`
          absolute

          hidden
          size-1.5
          rounded-full

          motion-safe:animate-pulse

          lg:block

          ${theme.dot}
        `}
      />

      {/* ARROW */}

      <span
        className={`
          absolute

          bottom-0

          font-mono
          text-[9px]

          lg:bottom-auto
          lg:right-0

          ${theme.text}
        `}
      >
        <span className="lg:hidden">▼</span>

        <span className="hidden lg:inline">›</span>
      </span>
    </div>
  );
}
