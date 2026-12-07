import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectRepository = {
  label: string;
  url: string;
};

export type ProjectDetailSection = {
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  role: string;
  highlights: string[];
  technologies: string[];
  repositories: ProjectRepository[];
  liveDemo: string | null;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  status: string;
  detailSections: ProjectDetailSection[];
  externalOnly?: boolean;
  notes?: string;
};

const cataloguePath = path.join(process.cwd(), "content", "projects.md");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(record: Record<string, unknown>, key: string, context: string): string {
  const value = record[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Invalid project catalogue: ${context}.${key} must be a non-empty string`);
  }
  return value;
}

function stringArray(value: unknown, key: string, context: string): string[] {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    throw new Error(`Invalid project catalogue: ${context}.${key} must be an array of strings`);
  }
  return value;
}

function parseProject(value: unknown, index: number): Project {
  const context = `projects[${index}]`;
  if (!isRecord(value)) throw new Error(`Invalid project catalogue: ${context} must be an object`);

  const slug = requiredString(value, "slug", context);
  const rawRepositories = value.repositories;
  if (!Array.isArray(rawRepositories) || !rawRepositories.every((repository) =>
    isRecord(repository) && typeof repository.label === "string" && typeof repository.url === "string"
  )) {
    throw new Error(`Invalid project catalogue: ${context}.repositories must contain labels and URLs`);
  }

  const rawSections = value.detailSections;
  if (!Array.isArray(rawSections) || !rawSections.every((section) =>
    isRecord(section) && typeof section.heading === "string" && typeof section.body === "string"
  )) {
    throw new Error(`Invalid project catalogue: ${context}.detailSections must contain headings and Markdown bodies`);
  }

  if (typeof value.featured !== "boolean") {
    throw new Error(`Invalid project catalogue: ${context}.featured must be a boolean`);
  }
  if (value.liveDemo !== null && typeof value.liveDemo !== "string") {
    throw new Error(`Invalid project catalogue: ${context}.liveDemo must be a URL or null`);
  }
  if (value.externalOnly !== undefined && typeof value.externalOnly !== "boolean") {
    throw new Error(`Invalid project catalogue: ${context}.externalOnly must be a boolean`);
  }

  return {
    ...value,
    slug,
    title: requiredString(value, "title", context),
    category: requiredString(value, "category", context),
    tagline: requiredString(value, "tagline", context),
    summary: requiredString(value, "summary", context),
    description: requiredString(value, "description", context),
    role: requiredString(value, "role", context),
    highlights: stringArray(value.highlights, "highlights", context),
    technologies: stringArray(value.technologies, "technologies", context),
    repositories: rawRepositories as ProjectRepository[],
    liveDemo: value.liveDemo,
    coverImage: requiredString(value, "coverImage", context),
    gallery: stringArray(value.gallery, "gallery", context),
    featured: value.featured,
    status: requiredString(value, "status", context),
    detailSections: rawSections as ProjectDetailSection[],
    externalOnly: value.externalOnly as boolean | undefined,
    notes: typeof value.notes === "string" ? value.notes : undefined,
  };
}

export function getAllProjects(): Project[] {
  const { data } = matter(readFileSync(cataloguePath, "utf8"));
  if (!Array.isArray(data.projects)) {
    throw new Error("Invalid project catalogue: frontmatter must contain a projects array");
  }

  const projects = data.projects.map(parseProject);
  const slugs = new Set<string>();
  for (const project of projects) {
    if (slugs.has(project.slug)) {
      throw new Error(`Invalid project catalogue: duplicate slug '${project.slug}'`);
    }
    slugs.add(project.slug);
  }
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((project) => project.featured);
}