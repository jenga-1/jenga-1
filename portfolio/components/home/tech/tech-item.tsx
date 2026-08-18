import { TECH_ICONS } from "./tech-icons";

type TechIconName = keyof typeof TECH_ICONS;

type TechItemProps = {
  name: string;
  icon: TechIconName;
  color: string;
};

export function TechItem({ name, icon, color }: TechItemProps) {
  const Icon = TECH_ICONS[icon];

  return (
    <div
      className="
        group
        flex
        min-w-20.5 
        sm:min-w-23
        shrink-0
        cursor-default
        flex-col
        items-center
        justify-center
        gap-2
        py-2
      "
    >
      <div
        className="
          relative
          grid
          size-11
          place-items-center
          transition
          duration-300
          group-hover:-translate-y-1
          group-hover:scale-110
        "
      >
        <div
          aria-hidden
          className="
            absolute
            inset-1
            rounded-full
            opacity-0
            blur-xl
            transition
            duration-300
            group-hover:opacity-30
          "
          style={{
            backgroundColor: color,
          }}
        />

        <Icon
          className="
            relative
            z-10
            size-7 
            sm:size-8
            transition
            duration-300
          "
          style={{
            color,
          }}
        />
      </div>

      <span
        className="
          whitespace-nowrap
          font-mono
          text-[11px]
          text-white/55
          transition
          duration-300
          group-hover:text-white
        "
      >
        {name}
      </span>
    </div>
  );
}
