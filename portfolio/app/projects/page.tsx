import type { Metadata } from "next";

import { ProjectsDirectory } from "@/components/projects/projects-directory";

import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects // JENGA LABS",

  description:
    "Projects, experiments and software systems built inside JENGA LABS.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return <ProjectsDirectory projects={projects} />;
}
