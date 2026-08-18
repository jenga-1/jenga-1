import {
  MapPin,
  Radio,
} from "lucide-react";

import {
  PORTFOLIO,
} from "@/data/portfolio";

import {
  ContactAction,
} from "./contact-action";

import {
  FinalTransmission,
} from "./final-transmission";

export function ContactSection() {
  const {
    contact,
    footer,
  } = PORTFOLIO;

  return (
    <section
      id="contact"
      className="
        scroll-mt-20
        pt-4
      "
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-surface/70
          px-5
          py-7
          sm:px-7
          sm:py-9
          lg:px-10
          lg:py-11
        "
      >
        {/* ambient lights */}

        <div
          aria-hidden
          className="
            pointer-events-none
            absolute
            -left-24
            top-1/2
            size-64
            -translate-y-1/2
            rounded-full
            bg-neon-pink/4.5
            blur-[90px]
          "
        />

        <div
          aria-hidden
          className="
            pointer-events-none
            absolute
            -right-24
            top-1/2
            size-64
            -translate-y-1/2
            rounded-full
            bg-neon-cyan/[0.035]
            blur-[90px]
          "
        />

        <div
          className="
            relative
            z-10
            grid
            gap-10
            lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)]
            lg:items-center
          "
        >
          {/* LEFT */}

          <div>
            <div
              className="
                flex
                items-center
                gap-2
                font-mono
                text-[10px]
                text-neon-cyan
                sm:text-xs
              "
            >
              <Radio className="size-3.5" />

              &gt; {contact.eyebrow}
            </div>

            <h2
              className="
                mt-5
                max-w-3xl
                font-pixel
                text-[clamp(1.45rem,5vw,3rem)]
                leading-tight
                tracking-[-0.035em]
                text-white
              "
            >
              LET&apos;S BUILD
              <span
                className="
                  block
                  text-neon-pink
                  drop-shadow-[0_0_18px_rgba(255,0,255,0.2)]
                "
              >
                SOMETHING WEIRD.
              </span>
            </h2>

            <p
              className="
                mt-6
                max-w-xl
                font-mono
                text-sm
                leading-7
                text-white/45
              "
            >
              {contact.description}
            </p>

            <div
              className="
                mt-6
                flex
                items-center
                gap-2
                font-mono
                text-[10px]
                text-white/30
              "
            >
              <MapPin
                className="
                  size-3.5
                  text-neon-cyan/70
                "
              />

              {contact.location}
            </div>
          </div>

          {/* RIGHT */}

          <div>
            <div
              className="
                flex
                flex-col
                gap-3
              "
            >
              {contact.actions.map(
                (action) => (
                  <ContactAction
                    key={
                      action.label
                    }
                    {...action}
                  />
                ),
              )}
            </div>

            <div
              className="
                mt-5
                flex
                items-center
                gap-2
                rounded-lg
                border
                border-neon-green/15
                bg-neon-green/2.5
                px-3
                py-2.5
                font-mono
                text-[9px]
                text-neon-green/65
              "
            >
              <span className="relative flex size-2">
                <span
                  className="
                    absolute
                    inline-flex
                    size-full
                    rounded-full
                    bg-neon-green
                    opacity-40
                    motion-safe:animate-ping
                  "
                />

                <span
                  className="
                    relative
                    size-2
                    rounded-full
                    bg-neon-green
                  "
                />
              </span>

              {contact.status}
            </div>
          </div>
        </div>
      </div>

      <FinalTransmission
        {...footer}
      />
    </section>
  );
}