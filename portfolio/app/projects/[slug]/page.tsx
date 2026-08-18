import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { ProjectPage } from "@/components/projects/project-page";

import { getProjectBySlug, getProjects } from "@/lib/projects";

type ProjectRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const projects = getProjects();

  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found // JENGA",
    };
  }

  return {
    title: `${project.name} // JENGA LABS`,

    description: project.description,
  };
}

export default async function ProjectRoute({ params }: ProjectRouteProps) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectPage project={project} />;
}
