import {
  BookOpen,
  Star,
  UserRound,
  Users,
} from "lucide-react";

type GithubStatsProps = {
  repositories: number;
  followers: number;
  following: number;
  stars: number;
};

const numberFormatter =
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });

export function GithubStats({
  repositories,
  followers,
  following,
  stars,
}: GithubStatsProps) {
  const stats = [
    {
      label: "Repositories",
      value: repositories,
      icon: BookOpen,
      color: "text-neon-cyan",
    },

    {
      label: "Followers",
      value: followers,
      icon: Users,
      color: "text-neon-purple",
    },

    {
      label: "Stars",
      value: stars,
      icon: Star,
      color: "text-neon-yellow",
    },

    {
      label: "Following",
      value: following,
      icon: UserRound,
      color: "text-neon-pink",
    },
  ];

  return (
    <div
      className="
        mt-7
        grid
        grid-cols-2
        border-t
        border-white/10
        pt-5
        sm:grid-cols-4
      "
    >
      {stats.map(
        ({
          label,
          value,
          icon: Icon,
          color,
        }) => (
          <div
            key={label}
            className="
              flex
              flex-col
              items-center
              border-white/10
              px-2
              text-center
              sm:not-last:border-r
            "
          >
            <div className="flex items-center gap-2">
              <Icon
                className={`size-4 ${color}`}
              />

              <strong className="font-mono text-xl text-white">
                {numberFormatter.format(
                  value,
                )}
              </strong>
            </div>

            <span className="mt-1.5 text-[11px] text-white/40">
              {label}
            </span>
          </div>
        ),
      )}
    </div>
  );
}