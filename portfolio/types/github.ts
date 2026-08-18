export type GithubUserResponse = {
  login: string;
  name: string | null;

  avatar_url: string;
  html_url: string;

  bio: string | null;
  location: string | null;

  public_repos: number;
  followers: number;
  following: number;
};

export type GithubRepositoryResponse = {
  stargazers_count: number;
};

export type GithubProfile = {
  username: string;
  name: string | null;

  avatarUrl: string;
  profileUrl: string;

  bio: string | null;
  location: string | null;

  repositories: number;
  followers: number;
  following: number;
  stars: number;
};