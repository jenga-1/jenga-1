import type { PortfolioProject } from "@/types/portfolio";

import { getProjectIndex } from "@/lib/projects";

import { ProjectHero } from "./project-hero";

import { ProjectOverview } from "./project-overview";

import { ProjectFeatures } from "./project-features";

import { ProjectArchitecture } from "./project-architecture";

type ProjectPageProps = {
  project: PortfolioProject;
};

export function ProjectPage({ project }: ProjectPageProps) {
  const index = getProjectIndex(project.slug);

  const projectNumber = String(index + 1).padStart(3, "0");

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-x-clip
        bg-background
        text-foreground
      "
    >
      <ProjectHero project={project} projectNumber={projectNumber} />

      <div
        className="
          mx-auto
          w-full
          max-w-375

          space-y-4

          px-4
          py-4
          pb-16

          sm:px-6
          sm:py-5

          lg:space-y-5
          lg:px-8
          lg:py-6
          lg:pb-20
        "
      >
        <ProjectOverview project={project} />

        <ProjectFeatures project={project} />

        <ProjectArchitecture project={project} />
        
      </div>
    </main>
  );
}
