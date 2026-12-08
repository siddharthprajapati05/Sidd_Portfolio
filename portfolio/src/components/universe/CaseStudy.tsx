import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "~/types/data";
import { ProjectVisual } from "~/components/universe/ProjectVisual";

export function CaseStudy({ project, subtitle, introduction, children }: {
  project: Project;
  subtitle: React.ReactNode;
  introduction: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="case-study">
      <div className="case-hero">
        <div className="universe-shell">
          <div className="case-links">
            <Link className="text-link" href="/#projects"><ArrowLeft size={16} /> Back to Projects</Link>
            {project.githubUrl && <a className="text-link" href={project.githubUrl}><Github size={16} /> View code on GitHub</a>}
            {project.liveUrl && <a className="text-link" href={project.liveUrl}>Live Demo <ArrowUpRight size={16} /></a>}
          </div>
          <header className="case-header">
            <p className="eyebrow">Technical case study</p>
            <h1>{project.title}</h1>
            <p className="case-subtitle">{subtitle}</p>
          </header>
          <div className="case-overview">
            <div><p>{introduction}</p><ul className="tech-line">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>
            <ProjectVisual project={project} media />
          </div>
          {!!project.highlights?.length && (
            <dl className="case-metrics">
              {project.highlights.map(({ label, detail }) => <div key={label} data-entrance><dt>{label}</dt><dd>{detail}</dd></div>)}
            </dl>
          )}
        </div>
      </div>
      <div className="universe-shell case-body">{children}</div>
      <div className="universe-shell case-end"><Link className="text-link" href="/#projects"><ArrowLeft size={16} /> Back to Projects</Link></div>
    </article>
  );
}

export function DataBars({ title, rows, max, unit = "" }: {
  title: string;
  rows: { label: string; value: number; display?: string }[];
  max: number;
  unit?: string;
}) {
  return (
    <figure className="data-bars" data-entrance>
      <figcaption>{title}</figcaption>
      <ul>
        {rows.map(({ label, value, display }) => (
          <li key={label}>
            <span>{label}</span><strong>{display ?? `${value}${unit}`}</strong>
            <div className="data-bar" aria-hidden="true"><i style={{ width: `${value / max * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
