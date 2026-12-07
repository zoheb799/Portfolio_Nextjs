import { ArrowUpRight } from "lucide-react";
import { Github } from "lucide-react";
import Link from "next/link";
import ProjectMedia from "@/components/ProjectMedia";
import type { Project } from "@/lib/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardContent = (
    <>
      <ProjectMedia
        src={project.coverImage}
        title={project.title}
        category={project.category}
        className="project-card-media"
        sizes="(max-width: 720px) 90vw, (max-width: 1100px) 42vw, 28vw"
        priority={index < 2}
      />
      <div className="project-card-copy">
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span className="project-card-icon" aria-hidden="true">
            {project.externalOnly ? <Github size={18} /> : <ArrowUpRight size={18} />}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.technologies.length > 0 && (
          <ul className="project-tags" aria-label="Technologies">
            {project.technologies.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        <span className="project-card-action">
          {project.externalOnly ? "Visit GitHub profile" : "View project"}
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </>
  );

  return project.externalOnly ? (
    <a
      className="project-card"
      href={project.repositories[0]?.url ?? "https://github.com/zoheb799"}
      target="_blank"
      rel="noopener noreferrer"
    >
      {cardContent}
    </a>
  ) : (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      {cardContent}
    </Link>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <div className="project-showcase">
      <header className="project-showcase-heading">
        <p className="eyebrow">Selected work / 2022—26</p>
        <h2>Projects</h2>
        <p>Products, experiments, and interfaces built to solve real problems.</p>
      </header>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
