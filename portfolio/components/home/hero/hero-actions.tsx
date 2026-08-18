type HeroAction = {
  label: string;
  prefix?: string;
  href: string;
  variant: "primary" | "secondary";
  external?: boolean;
};

type HeroActionsProps = {
  actions: readonly HeroAction[];
};

export function HeroActions({ actions }: HeroActionsProps) {
  return (
    <div
      data-hero-actions
      className="
    mt-8
    flex
    w-full
    flex-col
    items-start
    gap-4
    sm:w-auto
    sm:flex-row
  "
    >
      {actions.map((action) => {
        const primary = action.variant === "primary";

        return (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noreferrer" : undefined}
            className={`
              group
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-md
              border
              px-6
              py-3
              font-mono
              text-sm
              transition
              duration-300

              ${
                primary
                  ? `
                    border-[#ff4da6]
                    bg-[#ff4da6]/10
                    text-[#ff8acb]
                    shadow-[0_0_25px_rgba(255,0,255,0.15)]
                    hover:bg-[#ff4da6]/20
                    hover:shadow-[0_0_35px_rgba(255,0,255,0.28)]
                  `
                  : `
                    border-[#00e5ff]/70
                    bg-[#00e5ff]/5
                    text-[#00e5ff]
                    hover:bg-[#00e5ff]/10
                    hover:shadow-[0_0_30px_rgba(0,229,255,0.18)]
                  `
              }
            `}
          >
            {action.prefix && <span>{action.prefix}</span>}

            <span>{action.label}</span>
          </a>
        );
      })}
    </div>
  );
}
