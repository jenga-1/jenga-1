import { PORTFOLIO } from "@/data/portfolio";
import { getGithubProfile } from "@/lib/github";

import { GithubAvatar } from "./github-avatar";
import { GithubStats } from "./github-stats";
import { OnlineStatus } from "./online-status";
import { ProfileCardShell } from "./profile-card-shell";

export async function GithubProfileCard() {
  const { identity, github } =
    PORTFOLIO;

  const liveProfile =
    github.useLiveData
      ? await getGithubProfile(
          github.username,
        )
      : null;

  const profile = {
    name:
      liveProfile?.name ??
      identity.name,

    username:
      liveProfile?.username ??
      github.username,

    avatarUrl:
      liveProfile?.avatarUrl ??
      identity.avatarUrl,

    location:
      liveProfile?.location ??
      identity.location,

    bio:
      liveProfile?.bio ??
      identity.bio,

    profileUrl:
      liveProfile?.profileUrl ??
      `https://github.com/${github.username}`,

    repositories:
      liveProfile?.repositories ?? 0,

    followers:
      liveProfile?.followers ?? 0,

    following:
      liveProfile?.following ?? 0,

    stars:
      liveProfile?.stars ?? 0,
  };

  return (
    <ProfileCardShell>
      <div className="flex flex-col gap-7 sm:flex-row">
        <GithubAvatar
          src={profile.avatarUrl}
          alt={`${profile.name} GitHub avatar`}
        />

        <div className="min-w-0 flex-1">
          <a
            href={profile.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="
              inline-block
              text-3xl
              font-semibold
              tracking-tight
              text-white
              transition
              hover:text-neon-cyan
            "
          >
            {profile.name}
          </a>

          <p
            className="
              mt-1
              font-mono
              text-sm
              text-neon-cyan
            "
          >
            @{profile.username}
          </p>

          <OnlineStatus
            label={
              github.status.label
            }
          />
        </div>
      </div>

      <div
        className="
          mt-6
          space-y-2
          text-sm
          text-white/60
        "
      >
        <p>{identity.role}</p>

        <p>
          {profile.location}
        </p>
      </div>

      <p
        className="
          mt-5
          max-w-md
          font-mono
          text-sm
          leading-6
          text-white/55
        "
      >
        “{profile.bio}”
      </p>

      {github.showStats && (
        <GithubStats
          repositories={
            profile.repositories
          }
          followers={
            profile.followers
          }
          following={
            profile.following
          }
          stars={
            profile.stars
          }
        />
      )}
    </ProfileCardShell>
  );
}