"use client";

import { useEffect, useRef, useState } from "react";

import { Menu, X } from "lucide-react";

import type { NavigationItem } from "@/types/portfolio";

import { MobileNav } from "./mobile-nav";

import { NavbarLink } from "./navbar-link";

import { SystemStatus } from "./system-status";

type NavbarShellProps = {
  logo: string;
  status: string;

  navigation: readonly NavigationItem[];
};

export function NavbarShell({ logo, status, navigation }: NavbarShellProps) {
  const [scrolled, setScrolled] = useState(false);

  const [activeHref, setActiveHref] = useState(navigation[0]?.href ?? "#about");

  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollFrameRef = useRef<number | null>(null);

  /*
   * ─────────────────────────────────────────
   * NAVBAR SCROLL SPY
   * ─────────────────────────────────────────
   *
   * One deterministic system controls:
   *
   * - navbar scrolled state
   * - active navigation item
   *
   * We intentionally avoid IntersectionObserver
   * here because overlapping sections can fight
   * for the active state during very fast scroll.
   */

  useEffect(() => {
    const sectionItems = navigation
      .filter((item) => item.href.startsWith("#"))
      .map((item) => {
        const element = document.querySelector<HTMLElement>(item.href);

        return {
          href: item.href,
          element,
        };
      })
      .filter(
        (
          item,
        ): item is {
          href: string;
          element: HTMLElement;
        } => Boolean(item.element),
      );

    if (sectionItems.length === 0) {
      return;
    }

    const firstItem = sectionItems[0];

    const lastItem = sectionItems[sectionItems.length - 1];

    function updateNavbar() {
      scrollFrameRef.current = null;

      const scrollY = window.scrollY;

      /*
       * Background / navbar styling.
       */
      setScrolled(scrollY > 32);

      /*
       * Explicit TOP boundary.
       *
       * Prevents the navbar from staying
       * on Work/Stack after a very fast
       * scroll back to the beginning.
       */
      if (scrollY <= 8) {
        setActiveHref(firstItem.href);

        return;
      }

      const documentHeight = document.documentElement.scrollHeight;

      const viewportBottom = scrollY + window.innerHeight;

      const distanceToBottom = documentHeight - viewportBottom;

      /*
       * Explicit BOTTOM boundary.
       *
       * Some final sections are too short
       * to naturally cross the activation
       * line before scrolling stops.
       */
      if (distanceToBottom <= 8) {
        setActiveHref(lastItem.href);

        return;
      }

      /*
       * Virtual activation line.
       *
       * A section becomes active once its
       * top crosses ~30% of the viewport.
       */
      const activationLine = window.innerHeight * 0.3;

      let nextHref = firstItem.href;

      for (const item of sectionItems) {
        const rect = item.element.getBoundingClientRect();

        if (rect.top <= activationLine) {
          nextHref = item.href;
        } else {
          /*
           * Elements are in DOM order,
           * so once one hasn't crossed
           * the line, later ones haven't
           * either.
           */
          break;
        }
      }

      setActiveHref((current) => (current === nextHref ? current : nextHref));
    }

    function requestUpdate() {
      /*
       * Scroll can fire many times per frame,
       * especially with middle-mouse autoscroll.
       *
       * Only calculate once per animation frame.
       */
      if (scrollFrameRef.current !== null) {
        return;
      }

      scrollFrameRef.current = window.requestAnimationFrame(updateNavbar);
    }

    /*
     * Calculate immediately on mount.
     */
    updateNavbar();

    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);

      window.removeEventListener("resize", requestUpdate);

      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);

        scrollFrameRef.current = null;
      }
    };
  }, [navigation]);

  /*
   * Escape closes mobile navigation.
   */

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`
        sticky
        top-0
        z-50
        border-b
        transition-[background-color,border-color,box-shadow]
        duration-300
        backdrop-blur-md

        ${
          scrolled
            ? `
              border-white/10
              bg-background/90
              shadow-[0_8px_40px_rgba(0,0,0,0.25)]
            `
            : `
              border-white/6
              bg-background/70
            `
        }
      `}
    >
      {/* tiny system color line */}

      <div
        aria-hidden
        className="
          absolute
          inset-x-0
          top-0
          h-px
          bg-linear-to-r
          from-neon-pink/25
          via-neon-purple/10
          to-neon-green/20
        "
      />

      <div
        className="
  mx-auto
  flex
  h-14
  w-full
  max-w-[1800px]
  items-center
  justify-between
  px-4

  sm:px-6

  md:h-16

  lg:px-8
"
      >
        {/* LOGO */}

        <a
          href="#about"
          onClick={() => setActiveHref("#about")}
          className="
            flex
            items-center
            font-mono
            text-lg
            font-semibold
            tracking-[0.14em]
            text-neon-pink
            sm:text-xl
          "
        >
          {logo.slice(0, -1)}

          <span
            aria-hidden
            className="
              text-neon-pink
              motion-safe:animate-pulse
            "
          >
            _
          </span>
        </a>

        {/* DESKTOP NAV */}

        <nav
          className="
            hidden
            items-center
            gap-8
            md:flex
            lg:gap-10
          "
        >
          {navigation.map((item) => (
            <NavbarLink
              key={item.href}
              {...item}
              active={activeHref === item.href}
              onClick={() => setActiveHref(item.href)}
            />
          ))}
        </nav>

        {/* RIGHT SIDE */}

        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((current) => !current)}
            className="
              grid
              size-9
              place-items-center
              rounded-lg
              border
              border-white/10
              bg-white/2,5
              text-white/55
              transition
              hover:border-neon-cyan/30
              hover:text-neon-cyan
              md:hidden
            "
          >
            {mobileOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>

          <SystemStatus label={status} />
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        activeHref={activeHref}
        navigation={navigation}
        onNavigate={() => setMobileOpen(false)}
      />
    </header>
  );
}
