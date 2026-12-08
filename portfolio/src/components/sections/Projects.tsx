import Link from "next/link";
import { ArrowUpRight, Github, Package } from "lucide-react";
import { projects } from "~/data/projects";
import { ProjectVisual } from "~/components/universe/ProjectVisual";
import { ProjectScroll } from "~/components/universe/ProjectScroll";

export function Projects() {
  return (
    <section id="projects" className="universe-section project-section">
      <div className="universe-shell section-intro">
        <p className="eyebrow">Project archive</p>
        <h2 data-entrance>Selected projects<span>.</span></h2>
        <p>A selection of my recent work</p>
      </div>
      <div className="project-runway">
        <div className="project-sticky universe-shell">
          <nav className="project-index" aria-label="Jump to a project">
            {projects.map((project, index) => (
              <a key={project.id} href={`#exhibit-${project.id}`} aria-label={project.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{project.id === "mgrs" ? "MGRS" : project.title.split(" — ")[0]}</span>
              </a>
            ))}
          </nav>
          <div className="project-viewport">
            <div className="project-track">
              {projects.map((project, index) => (
                <article className="exhibit" key={project.id} id={`exhibit-${project.id}`}>
                  <div className="exhibit-copy">
                    <p className="eyebrow">Project {String(index + 1).padStart(2, "0")}</p>
                    <h3>{project.title}</h3>
                    <p className="exhibit-description">{project.description}</p>
                    <ul className="tech-line" aria-label="Technologies">
                      {project.techStack.map((tech) => <li key={tech}>{tech}</li>)}
                    </ul>
                    <div className="exhibit-links">
                      {project.caseStudyUrl && <Link className="universe-button primary" data-magnetic href={project.caseStudyUrl}>View Case Study <ArrowUpRight size={15} /></Link>}
                      {project.githubUrl && <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
                      {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={15} /></a>}
                      {project.npmUrl && <a className="text-link" href={project.npmUrl} target="_blank" rel="noopener noreferrer"><Package size={16} /> npm</a>}
                    </div>
                  </div>
                  <div className="exhibit-evidence">
                    <ProjectVisual project={project} />
                    {!!project.highlights?.length && (
                      <dl className="exhibit-metrics">
                        {project.highlights.map(({ label, detail }) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
                      </dl>
                    )}
                    {project.id === "lexarag" && <dl className="exhibit-metrics"><div><dt>500 / 100</dt><dd>Chunk size / overlap in characters</dd></div><div><dt>768</dt><dd>Embedding dimensions</dd></div><div><dt>Top 5</dt><dd>Retrieved chunks</dd></div></dl>}
                    {project.id === "retail-analytics" && <dl className="exhibit-metrics"><div><dt>~100,000</dt><dd>Orders in the source dataset</dd></div><div><dt>10M+</dt><dd>Synthetic row capacity</dd></div><div><dt>10 sec</dt><dd>Read-only query timeout</dd></div></dl>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ProjectScroll />
    </section>
  );
}
