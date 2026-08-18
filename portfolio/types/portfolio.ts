export type HeroActionVariant = "primary" | "secondary";

export type ProjectAccent = "pink" | "cyan" | "green";

export type ProjectStatus = "development" | "stable" | "live" | "archived";

export type ProjectIcon = "music" | "streaming" | "finance";

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export type PortfolioProject = {
  slug: string;

  name: string;
  tagline: string;
  description: string;

  icon: ProjectIcon;
  accent: ProjectAccent;

  featured: boolean;
  active: boolean;

  status: ProjectStatus;

  year: string;
  role: string;

  technologies: readonly string[];

  links: {
    website: string;
    github: string;
  };

  overview: {
    heading: string;
    description: string;
  };

  features: readonly ProjectFeature[];

  architecture: ProjectArchitecture;

  gallery: readonly ProjectImage[];
};
export type ProjectArchitectureStage = {
  label: string;

  items: readonly string[];
};

export type ProjectArchitecture = {
  heading: string;

  description: string;

  stages: readonly ProjectArchitectureStage[];
};

export type NavigationItem = {
  label: string;
  href: string;
};
