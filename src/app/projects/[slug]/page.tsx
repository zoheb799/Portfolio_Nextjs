import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectMedia from "@/components/ProjectMedia";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjects()
    .filter((project) => !project.externalOnly)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.externalOnly) return { title: "Project not found" };

  return {
    title: `${project.title} | Khaja Zoheb Uddin`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.externalOnly) notFound();

  const gallery = [...new Set([project.coverImage, ...project.gallery])];

  return (
    <main className="project-detail-page">
      <Navbar />
      <div className="project-detail-shell">
        <Link className="project-back-link" href="/#projects">
          <ArrowLeft size={16} aria-hidden="true" /> Back to selected work
        </Link>

        <div className="project-detail-layout">
          <aside className="project-detail-gallery" aria-label={`${project.title} image gallery`}>
            {gallery.map((image, index) => (
              <ProjectMedia
                key={image}
                src={image}
                title={project.title}
                category={index === 0 ? "Project overview" : `Project image ${index}`}
                className={index === 0 ? "project-detail-cover" : "project-detail-shot"}
                sizes="(max-width: 900px) 90vw, 42vw"
                priority={index === 0}
              />
            ))}
          </aside>

          <article className="project-detail-content">
            <p className="project-detail-category">{project.category}</p>
            <p className="project-detail-status">{project.status}</p>
            <h1>{project.title}</h1>
            <p className="project-detail-tagline">{project.tagline}</p>
            <p className="project-detail-description">{project.description}</p>

            <div className="project-detail-role">
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>

            {project.technologies.length > 0 && (
              <section className="project-detail-block">
                <h2>Technology</h2>
                <ul className="project-tags project-detail-tags">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </section>
            )}

            {project.highlights.length > 0 && (
              <section className="project-detail-block">
                <h2>Highlights</h2>
                <ul className="project-highlight-list">
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </section>
            )}

            {project.detailSections.map((section) => (
              <section className="project-detail-block project-markdown" key={section.heading}>
                <h2>{section.heading}</h2>
                <ReactMarkdown
                  components={{
                    a: ({ href, children, ...props }) => {
                      const external = href?.startsWith("http");
                      return (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          {...props}
                        >
                          {children}
                        </a>
                      );
                    },
                  }}
                >
                  {section.body}
                </ReactMarkdown>
              </section>
            ))}

            {(project.repositories.length > 0 || project.liveDemo) && (
              <nav className="project-detail-actions" aria-label="Project links">
                {project.repositories.map((repository) => (
                  <a key={repository.url} href={repository.url} target="_blank" rel="noopener noreferrer">
                    <Github size={17} aria-hidden="true" /> {repository.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
                {project.liveDemo && (
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                    Live demo <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </nav>
            )}
          </article>
        </div>
      </div>
    </main>
  );
}