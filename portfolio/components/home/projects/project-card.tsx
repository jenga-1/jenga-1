import Link from "next/link";

import { ArrowRight, Radio } from "lucide-react";

import { ProjectVisual } from "./project-visual";

import { ProjectCardShell } from "./project-card-shell";

import type { ProjectIconName } from "./project-icons";

import type { ProjectAccent } from "@/types/portfolio";

type ProjectCardProps = {
  slug: string;

  name: string;

  description: string;

  icon: ProjectIconName;

  accent: ProjectAccent;

  active?: boolean;

  badge?: string;

  technologies: readonly string[];

  /*
   * We keep this prop temporarily
   * because FeaturedProjects may already
   * be passing it.
   *
   * Home navigation no longer depends
   * on these external links.
   */
  links: {
    website: string;
    github: string;
  };
};

const ACCENTS = {
  pink: {
    color: "#ff4da6",

    border: "border-neon-pink/35 hover:border-neon-pink/65",

    title: "text-[#ff8acb]",

    glow: "shadow-[0_0_35px_rgba(255,0,255,0.08)]",

    activeGlow: "shadow-[0_0_50px_rgba(255,0,255,0.2)]",

    tag: "border-neon-pink/20 bg-neon-pink/5 text-[#ff8acb]",

    link: "text-[#ff8acb]",
  },

  cyan: {
    color: "#00e5ff",

    border: "border-neon-cyan/35 hover:border-neon-cyan/70",

    title: "text-neon-cyan",

    glow: "shadow-[0_0_35px_rgba(0,229,255,0.08)]",

    activeGlow:
      "shadow-[0_0_55px_rgba(0,229,255,0.22),0_0_80px_rgba(131,56,236,0.12)]",

    tag: "border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan",

    link: "text-neon-cyan",
  },

  green: {
    color: "#00ff9c",

    border: "border-neon-green/30 hover:border-neon-green/65",

    title: "text-neon-green",

    glow: "shadow-[0_0_35px_rgba(0,255,156,0.07)]",

    activeGlow: "shadow-[0_0_50px_rgba(0,255,156,0.18)]",

    tag: "border-neon-green/20 bg-neon-green/5 text-neon-green",

    link: "text-neon-green",
  },
} as const;

export function ProjectCard({
  slug,
  name,
  description,
  icon,
  accent,
  active = false,
  badge,
  technologies,
}: ProjectCardProps) {
  const styles = ACCENTS[accent];

  return (
    <ProjectCardShell active={active}>
      <Link
        href={`/projects/${slug}`}
        aria-label={`View ${name} project`}
        className="
          block
          h-full
          min-w-0
          w-full
          rounded-xl

          outline-none

          focus-visible:ring-2
          focus-visible:ring-neon-cyan/60
          focus-visible:ring-offset-2
          focus-visible:ring-offset-background
        "
      >
        <article
          className={`
            group
            relative

            flex
            h-full
            min-h-65

            min-w-0
            w-full
            max-w-full

            flex-col
            overflow-hidden

            rounded-xl
            border

            bg-black/20

            p-5

            transition
            duration-500

            hover:-translate-y-0.5

            ${styles.border}

            ${active ? styles.activeGlow : styles.glow}
          `}
        >
          {/* AMBIENT LIGHT */}

          <div
            aria-hidden
            className="
              pointer-events-none

              absolute
              -right-16
              -top-16

              size-40

              rounded-full

              opacity-10
              blur-3xl

              transition
              duration-500

              group-hover:opacity-20
            "
            style={{
              backgroundColor: styles.color,
            }}
          />

          {/* HEADER */}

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
            <ProjectVisual icon={icon} color={styles.color} active={active} />

            {badge && (
              <div
                className="
                  flex
                  items-center
                  gap-1.5

                  rounded-full
                  border
                  border-neon-green/25

                  bg-neon-green/5

                  px-2
                  py-1

                  font-mono
                  text-[9px]
                  text-neon-green
                "
              >
                <Radio className="size-3" />

                {badge}
              </div>
            )}
          </header>

          {/* TITLE */}

          <h3
            className={`
              relative
              z-10

              mt-4

              font-mono
              text-xl
              font-semibold

              ${styles.title}
            `}
          >
            {name}
          </h3>

          {/* DESCRIPTION */}

          <p
            className="
              relative
              z-10

              mt-3

              line-clamp-3

              wrap-break-word

              text-sm
              leading-6
              text-white/50
            "
          >
            {description}
          </p>

          {/* TECHNOLOGIES */}

          <div
            className="
              relative
              z-10

              mt-4

              flex
              flex-wrap
              gap-2
            "
          >
            {technologies.slice(0, 3).map((technology) => (
              <span
                key={technology}
                className={`
                      rounded
                      border

                      px-2
                      py-1

                      font-mono
                      text-[10px]

                      ${styles.tag}
                    `}
              >
                {technology}
              </span>
            ))}
          </div>

          {/* INTERNAL PROJECT LINK */}

          <div
            className="
              relative
              z-10

              mt-auto
              pt-6
            "
          >
            <span
              className={`
                inline-flex
                items-center
                gap-2

                font-mono
                text-xs

                transition-all
                duration-300

                group-hover:gap-3

                ${styles.link}
              `}
            >
              VIEW PROJECT
              <ArrowRight
                className="
                  size-3.5

                  transition
                  duration-300

                  group-hover:translate-x-1
                "
              />
            </span>
          </div>

          {/* BOTTOM SIGNAL */}

          <div
            aria-hidden
            className="
              pointer-events-none

              absolute
              bottom-0
              left-5
              right-5

              h-px

              overflow-hidden
            "
          >
            <div
              className="
                h-full
                w-0

                transition-all
                duration-500

                group-hover:w-full
              "
              style={{
                backgroundColor: styles.color,
              }}
            />
          </div>
        </article>
      </Link>
    </ProjectCardShell>
  );
}
