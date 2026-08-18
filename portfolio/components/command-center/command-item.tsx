import { ArrowUpRight, CornerDownLeft } from "lucide-react";

import { COMMAND_ICONS, type CommandIconName } from "./command-icons";

type CommandItemProps = {
  label: string;
  description: string;

  icon: CommandIconName;

  active: boolean;
  external?: boolean;

  onSelect: () => void;
};

export function CommandItem({
  label,
  description,
  icon,
  active,
  external = false,
  onSelect,
}: CommandItemProps) {
  const Icon = COMMAND_ICONS[icon];

  return (
    <button
      data-command-item
      type="button"
      onClick={onSelect}
      className={`
        group
        flex
        w-full
        items-center
        gap-4
        rounded-lg
        border
        px-3
        py-3
        text-left
        transition
        duration-150

        ${
          active
            ? `
              border-neon-pink/30
              bg-neon-pink/6
              shadow-[0_0_25px_rgba(255,0,255,0.06)]
            `
            : `
              border-transparent
              bg-transparent
              hover:border-white/6
              hover:bg-white/2.5
            `
        }
      `}
    >
      <div
        className={`
          grid
          size-9
          shrink-0
          place-items-center
          rounded-md
          border
          transition

          ${
            active
              ? `
                border-neon-pink/30
                bg-neon-pink/6
                text-neon-pink
              `
              : `
                border-white/6
                bg-white/2
                text-white/40
                group-hover:text-neon-cyan
              `
          }
        `}
      >
        <Icon className="size-4" />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`
            font-mono
            text-sm
            transition

            ${active ? "text-white" : "text-white/70"}
          `}
        >
          {label}
        </p>

        <p
          className="
            mt-0.5
            truncate
            font-mono
            text-[10px]
            text-white/30
          "
        >
          {description}
        </p>
      </div>

      <div
        className={`
          shrink-0
          transition

          ${active ? "text-neon-pink" : "text-white/15"}
        `}
      >
        {external ? (
          <ArrowUpRight className="size-4" />
        ) : (
          <CornerDownLeft className="size-4" />
        )}
      </div>
    </button>
  );
}
