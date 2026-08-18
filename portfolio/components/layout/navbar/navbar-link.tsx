type NavbarLinkProps = {
  label: string;
  href: string;
  active: boolean;
  onClick?: () => void;
};

export function NavbarLink({
  label,
  href,
  active,
  onClick,
}: NavbarLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={
        active ? "page" : undefined
      }
      className={`
        group
        relative
        flex
        items-center
        gap-2
        py-2
        text-xs
        transition
        duration-300

        ${
          active
            ? "text-white"
            : "text-white/55 hover:text-white"
        }
      `}
    >
      <span
        className={`
          size-1.5
          rounded-full
          transition
          duration-300

          ${
            active
              ? `
                bg-neon-pink
                shadow-[0_0_10px_rgba(255,0,255,0.9)]
              `
              : `
                scale-0
                bg-neon-pink
                opacity-0
                group-hover:scale-100
                group-hover:opacity-70
              `
          }
        `}
      />

      <span>{label}</span>
    </a>
  );
}