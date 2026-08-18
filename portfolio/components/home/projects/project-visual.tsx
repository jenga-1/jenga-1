import {
  PROJECT_ICONS,
  type ProjectIconName,
} from "./project-icons";

type ProjectVisualProps = {
  icon: ProjectIconName;
  color: string;
  active?: boolean;
};

export function ProjectVisual({
  icon,
  color,
  active = false,
}: ProjectVisualProps) {
  const Icon = PROJECT_ICONS[icon];

  return (
    <div
      className="
        relative
        grid
        size-14
        place-items-center
      "
    >
      <div
        aria-hidden
        className={`
          absolute
          inset-1
          rounded-xl
          blur-xl
          transition
          duration-500

          ${
            active
              ? "opacity-35"
              : "opacity-15 group-hover:opacity-30"
          }
        `}
        style={{
          backgroundColor: color,
        }}
      />

      <div
        className="
          relative
          grid
          size-12
          place-items-center
          rounded-xl
          border
          border-white/10
          bg-white/2.5
          transition
          duration-300
          group-hover:-translate-y-1
          group-hover:scale-105
        "
      >
        <Icon
          className="size-7"
          style={{
            color,
          }}
        />
      </div>
    </div>
  );
}