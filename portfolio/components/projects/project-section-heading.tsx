import type { ProjectAccent } from "@/types/portfolio";

import { PROJECT_THEMES } from "./project-theme";

type ProjectSectionHeadingProps = {
  number: string;

  label: string;

  accent: ProjectAccent;

  description?: string;
};

export function ProjectSectionHeading({
  number,
  label,
  accent,
  description,
}: ProjectSectionHeadingProps) {
  const theme = PROJECT_THEMES[accent];

  return (
    <div
      className="
        flex
        flex-col
        gap-3

        border-b
        border-white/6

        pb-4

        sm:flex-row
        sm:items-end
        sm:justify-between
      "
    >
      <div
        className="
          flex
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
          {number}
        </span>

        <span
          className="
            font-mono
            text-[10px]
            text-white/15
          "
        >
          //
        </span>

        <h2
          className="
            font-mono
            text-xs
            font-semibold
            tracking-[0.08em]
            text-white/65

            sm:text-sm
          "
        >
          {label}
        </h2>
      </div>

      {description && (
        <p
          className="
            max-w-md
            font-mono
            text-[9px]
            leading-5
            text-white/20

            sm:text-right
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}
