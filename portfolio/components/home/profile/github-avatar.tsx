import Image from "next/image";

type GithubAvatarProps = {
  src: string;
  alt: string;
};

export function GithubAvatar({
  src,
  alt,
}: GithubAvatarProps) {
  return (
    <div
      className="
        relative
        isolate
        size-28
        sm:size-32
        shrink-0
        lg:size-36
      "
    >
      {/* glow */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-2
          -z-10
          rounded-full
          bg-neon-pink/25
          blur-2xl
        "
      />

      {/* orbit */}
      <div
        aria-hidden="true"
        className="
          absolute
          -inset-2
          rounded-full
          border
          border-neon-pink/30
          border-r-transparent
          border-t-neon-cyan/80
          motion-safe:animate-[spin_18s_linear_infinite]
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute
          -inset-3
          rounded-full
          border
          border-neon-purple/20
          border-b-neon-pink/60
          border-l-transparent
          motion-safe:animate-[spin_27s_linear_infinite_reverse]
        "
      />

      {/* avatar */}
      <div
        className="
          relative
          size-full
          overflow-hidden
          rounded-full
          border-2
          border-neon-pink/70
          bg-surface-raised
          shadow-[0_0_30px_rgba(255,0,255,0.2)]
        "
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="144px"
          className="object-cover"
        />
      </div>

      {/* presence */}
      <div
        className="
          absolute
          bottom-1
          right-1
          z-20
          grid
          size-7
          place-items-center
          rounded-full
          border-4
          border-surface
          bg-neon-green
          shadow-[0_0_18px_rgba(0,255,156,0.9)]
        "
      >
        <span
          aria-hidden
          className="
            absolute
            size-full
            rounded-full
            bg-neon-green/60
            motion-safe:animate-ping
          "
        />
      </div>
    </div>
  );
}