import {
  ArrowUpRight,
} from "lucide-react";

import {
  CONTACT_ICONS,
  type ContactIconName,
} from "./contact-icons";

type ContactAccent =
  | "pink"
  | "cyan";

type ContactActionProps = {
  label: string;
  href: string;

  icon: ContactIconName;
  accent: ContactAccent;

  external?: boolean;
};

const ACCENTS = {
  pink: `
    border-neon-pink/50
    bg-neon-pink/[0.04]
    text-[#ff8acb]
    hover:border-neon-pink
    hover:bg-neon-pink/[0.08]
    hover:shadow-[0_0_30px_rgba(255,0,255,0.15)]
  `,

  cyan: `
    border-neon-cyan/50
    bg-neon-cyan/[0.04]
    text-neon-cyan
    hover:border-neon-cyan
    hover:bg-neon-cyan/[0.08]
    hover:shadow-[0_0_30px_rgba(0,229,255,0.14)]
  `,
} as const;

export function ContactAction({
  label,
  href,
  icon,
  accent,
  external = false,
}: ContactActionProps) {
  const Icon =
    CONTACT_ICONS[icon];

  return (
    <a
      href={href}
      target={
        external
          ? "_blank"
          : undefined
      }
      rel={
        external
          ? "noreferrer"
          : undefined
      }
      className={`
        group
        flex
        min-w-37.5
        items-center
        justify-between
        gap-6
        rounded-lg
        border
        px-4
        py-3
        font-mono
        text-xs
        transition
        duration-300

        ${ACCENTS[accent]}
      `}
    >
      <span
        className="
          flex
          items-center
          gap-2.5
        "
      >
        <Icon className="size-4" />

        <span>
          &gt;_ {label}
        </span>
      </span>

      <ArrowUpRight
        className="
          size-3.5
          opacity-45
          transition
          duration-300
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
          group-hover:opacity-100
        "
      />
    </a>
  );
}