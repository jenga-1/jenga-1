type BootCommandProps = {
  command: string;
};

export function BootCommand({
  command,
}: BootCommandProps) {
  return (
    <div
      data-hero-boot
      className="
        mb-5
        flex
        items-center
        font-mono
        text-xs
        text-neon-cyan
        sm:text-sm
      "
    >
      <span className="mr-2 text-neon-green">
        &gt;
      </span>

      {command}

      <span
        aria-hidden
        className="
          ml-2
          inline-block
          h-[1em]
          w-[0.55em]
          animate-pulse
          bg-neon-cyan
        "
      />
    </div>
  );
}