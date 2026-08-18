type TerminalCommandType = "result" | "checklist";

type TerminalCommandProps = {
  user: string;
  hostname: string;

  command: string;

  type: TerminalCommandType;

  output: readonly string[];

  index: number;
};

export function TerminalCommand({
  user,
  hostname,
  command,
  type,
  output,
  index,
}: TerminalCommandProps) {
  return (
    <div
      data-terminal-block
      data-terminal-index={index}
      className="
    min-w-0
    max-w-full
    space-y-1
  "
    >
      <p
        className="
    flex
    min-w-0
    max-w-full
    flex-wrap
  "
      >
        <span className="text-white/45">
          {user}@{hostname}:~$
        </span>

        <span
          data-terminal-command
          data-text={command}
          className="ml-2 min-w-0 wrap-break-word text-white/65"
        >
          {command}
        </span>
      </p>

      <div data-terminal-output className="space-y-0.5">
        {output.map((line) => {
          const text = type === "checklist" ? `[✓] ${line}` : `> ${line}`;

          return (
            <p
              key={line}
              data-terminal-output-line
              data-text={text}
              className="
    min-w-0
    max-w-full

    whitespace-normal
    wrap-break-word

    text-neon-green
  "
            >
              {text}
            </p>
          );
        })}
      </div>
    </div>
  );
}
