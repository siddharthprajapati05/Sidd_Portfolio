import { ArrowUpRight } from "lucide-react";
import { experience } from "~/data/experience";

export function Experience() {
  return (
    <section id="experience" className="universe-section">
      <div className="universe-shell timeline-shell">
        <div className="section-intro timeline-intro">
          <p className="eyebrow">History · Education · Training</p>
          <h2 data-entrance>The Record<span>.</span></h2>
        </div>
        <ol className="record-list">
          {experience.map((entry) => (
            <li key={entry.id} data-entrance>
              <p className="eyebrow">{entry.period}</p>
              <h3>{entry.role}</h3>
              <p className="record-location">{entry.website ? <a href={entry.website} target="_blank" rel="noopener noreferrer">{entry.company} <ArrowUpRight size={12} /></a> : entry.company} <span>· {entry.location}</span></p>
              <ul className="record-details">{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <ul className="tech-line">{entry.techUsed.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
