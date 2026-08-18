import type { PortfolioProject } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

import { ProjectSectionHeading } from "./project-section-heading";

type ProjectFeaturesProps = {
  project: PortfolioProject;
};

export function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const theme = PROJECT_THEMES[project.accent];

  return (
    <section
      className="
        rounded-2xl
        border
        border-white/[0.07]

        bg-white/[0.012]

        p-5

        sm:p-7
        lg:p-9
      "
    >
      <ProjectSectionHeading
        number="02"
        label="SYSTEM CAPABILITIES"
        accent={project.accent}
        description={`${String(project.features.length).padStart(
          2,
          "0",
        )} MODULES DETECTED`}
      />

      <div
        className="
          mt-6

          grid
          gap-3

          md:grid-cols-2

          lg:mt-8
          lg:gap-4
        "
      >
        {project.features.map((feature, index) => (
          <article
            key={feature.title}
            className={`
  group
  relative
  min-h-52.5
  overflow-hidden
  rounded-xl
  border
  bg-black/20
  p-5
  transition
  duration-300

  sm:min-h-57.5
  sm:p-6

  ${theme.border}

  hover:-translate-y-1
`}
          >
            {/* AMBIENT GLOW */}

            <div
              aria-hidden
              className={`
                  pointer-events-none

                  absolute
                  -bottom-16
                  -right-16

                  size-40

                  rounded-full
                  blur-[70px]

                  opacity-0

                  transition
                  duration-500

                  group-hover:opacity-100

                  ${theme.background}
                `}
            />

            {/* INDEX */}

            <div
              className="
                  relative
                  z-10

                  flex
                  items-start
                  justify-between
                  gap-4
                "
            >
              <span
                className={`
                    font-pixel
                    text-xl
                    ${theme.text}
                  `}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span
                className="
                    font-mono
                    text-[8px]
                    text-white/15
                  "
              >
                CAPABILITY
              </span>
            </div>

            {/* CONTENT */}

            <div
              className="
                  relative
                  z-10
                  mt-10
                "
            >
              <h3
                className="
                    font-mono
                    text-sm
                    font-semibold
                    text-white/75

                    sm:text-base
                  "
              >
                {feature.title}
              </h3>

              <p
                className="
                    mt-3

                    max-w-lg

                    font-mono
                    text-[11px]
                    leading-6
                    text-white/35

                    sm:text-xs
                  "
              >
                {feature.description}
              </p>
            </div>

            {/* BOTTOM SIGNAL */}

            <div
              aria-hidden
              className="
                  absolute
                  bottom-0
                  left-5
                  right-5

                  h-px

                  overflow-hidden

                  bg-white/5
                "
            >
              <div
                className={`
                    h-full
                    w-0

                    transition-all
                    duration-500

                    group-hover:w-full

                    ${theme.dot}
                  `}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
