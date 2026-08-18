import { PORTFOLIO } from "@/data/portfolio";

export function getProjects() {
  return PORTFOLIO.projects;
}

export function getProjectBySlug(slug: string) {
  return PORTFOLIO.projects.find((project) => project.slug === slug) ?? null;
}

export function getProjectIndex(slug: string) {
  return PORTFOLIO.projects.findIndex((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const projects = PORTFOLIO.projects;

  const index = getProjectIndex(slug);

  if (index === -1) {
    return {
      previous: null,
      next: null,
    };
  }

  const previous =
    index === 0 ? projects[projects.length - 1] : projects[index - 1];

  const next =
    index === projects.length - 1 ? projects[0] : projects[index + 1];

  return {
    previous,
    next,
  };
}
