import type {
  GithubProfile,
  GithubRepositoryResponse,
  GithubUserResponse,
} from "@/types/github";

const GITHUB_API_URL = "https://api.github.com";

const GITHUB_API_VERSION = "2026-03-10";

function getGithubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": GITHUB_API_VERSION,
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function githubFetch<T>(
  path: string,
): Promise<T> {
  const response = await fetch(
    `${GITHUB_API_URL}${path}`,
    {
      headers: getGithubHeaders(),

      next: {
        revalidate: 3600,
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `GitHub API error: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

async function getRepositories(
  username: string,
  totalRepositories: number,
) {
  if (totalRepositories === 0) {
    return [];
  }

  const pages = Math.ceil(
    totalRepositories / 100,
  );

  const requests = Array.from(
    { length: pages },
    (_, index) => {
      const page = index + 1;

      return githubFetch<
        GithubRepositoryResponse[]
      >(
        `/users/${encodeURIComponent(
          username,
        )}/repos?type=owner&per_page=100&page=${page}`,
      );
    },
  );

  const responses = await Promise.all(requests);

  return responses.flat();
}

export async function getGithubProfile(
  username: string,
): Promise<GithubProfile | null> {
  try {
    const user =
      await githubFetch<GithubUserResponse>(
        `/users/${encodeURIComponent(
          username,
        )}`,
      );

    const repositories =
      await getRepositories(
        username,
        user.public_repos,
      );

    const stars = repositories.reduce(
      (total, repository) =>
        total +
        repository.stargazers_count,
      0,
    );

    return {
      username: user.login,
      name: user.name,

      avatarUrl: user.avatar_url,
      profileUrl: user.html_url,

      bio: user.bio,
      location: user.location,

      repositories: user.public_repos,
      followers: user.followers,
      following: user.following,
      stars,
    };
  } catch (error) {
    console.error(
      "Unable to load GitHub profile:",
      error,
    );

    return null;
  }
}