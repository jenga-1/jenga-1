import type { NavigationItem } from "@/types/portfolio";

import { NavbarLink } from "./navbar-link";

type MobileNavProps = {
  open: boolean;
  activeHref: string;

  navigation: readonly NavigationItem[];

  onNavigate: () => void;
};

export function MobileNav({
  open,
  activeHref,
  navigation,
  onNavigate,
}: MobileNavProps) {
  return (
    <div
      className={`
        absolute
        inset-x-0
        top-full
        overflow-hidden
        border-b
        border-white/10
        bg-background/95
        backdrop-blur-2xl
        transition-all
        duration-300
        md:hidden

        ${
          open
            ? `
              max-h-105
              translate-y-0
              opacity-100
            `
            : `
              pointer-events-none
              max-h-0
              -translate-y-2
              opacity-0
            `
        }
      `}
    >
      <div
        className="
          mx-auto
          max-w-[1800px]
          px-5
          py-5
        "
      >
        <p
          className="
            mb-4
            font-mono
            text-[10px]
            text-neon-cyan/60
          "
        >
          &gt; NAVIGATION_
        </p>

        <nav className="space-y-1">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`
                  group
                  flex
                  items-center
                  justify-between
                  border-b
                  border-white/4
                  py-3
                  font-mono
                  text-sm
                  transition

                  ${
                    activeHref === item.href
                      ? "text-neon-pink"
                      : "text-white/65 hover:text-white"
                  }
                `}
            >
              <span>
                <span
                  className="
                      mr-3
                      text-white/25
                    "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {item.label.toUpperCase()}
              </span>

              <span
                className="
                    -translate-x-1
                    text-neon-cyan
                    opacity-0
                    transition
                    group-hover:translate-x-0
                    group-hover:opacity-100
                  "
              >
                →
              </span>
            </a>
          ))}
        </nav>

        <p
          className="
            mt-5
            font-mono
            text-[9px]
            text-white/25
          "
        >
          TAP LINK // CLOSE SYSTEM MENU
        </p>
        <button
          type="button"
          onClick={() => {
            onNavigate();

            window.dispatchEvent(new Event("jenga:command-center"));
          }}
          className="
    mt-5
    flex
    w-full
    items-center
    justify-between
    rounded-lg
    border
    border-neon-purple/20
    bg-neon-purple/[0.035]
    px-3
    py-3
    font-mono
    text-xs
    text-neon-purple
    transition
    hover:border-neon-purple/40
    hover:bg-neon-purple/6
  "
        >
          <span>&gt;_ COMMAND CENTER</span>

          <span
            className="
      text-[9px]
      text-white/25
    "
          >
            CTRL K
          </span>
        </button>
      </div>
    </div>
  );
}
