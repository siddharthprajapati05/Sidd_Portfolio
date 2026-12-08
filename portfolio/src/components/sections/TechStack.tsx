"use client";

import { useState } from "react";
import { skillCategories } from "~/data/skills";
import { SkillBadge } from "~/components/ui/SkillBadge";

const positions = [[50, 15], [86, 42], [73, 84], [27, 84], [14, 42]];

export function TechStack() {
  const [selected, setSelected] = useState<string | null>(null);
  const toggle = (category: string) => setSelected((current) => current === category ? null : category);
  return (
    <section id="skills" className="universe-section skills-section">
      <div className="universe-shell">
        <div className="section-intro">
          <p className="eyebrow">Technical constellation</p>
          <h2 data-entrance>Skills &amp; Expertise<span>.</span></h2>
          <p>A collection of technologies I&apos;m proficient with, from languages to frameworks and tools</p>
        </div>
        <div className="skills-layout">
          <div className="constellation">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="25" />
              <circle cx="50" cy="50" r="37" />
              <circle cx="50" cy="50" r="46" />
              {positions.map(([x, y], index) => (
                <path key={index} d={`M50 50 L${x} ${y} L${positions[(index + 1) % positions.length].join(" ")}`} pathLength="100" />
              ))}
            </svg>
            <div className="constellation-core"><span /><span /><span /></div>
            {skillCategories.map(({ category }, index) => (
              <button key={category} aria-pressed={selected === category} className="constellation-node" onClick={() => toggle(category)} style={{
                left: `${positions[index][0]}%`, top: `${positions[index][1]}%`,
              }}><i />{category}</button>
            ))}
          </div>
          <div>
            <div className="skill-filters" aria-label="Filter skills">
              <button aria-pressed={selected === null} onClick={() => setSelected(null)}>All skills</button>
              {skillCategories.map(({ category }) => <button key={category} aria-pressed={selected === category} onClick={() => toggle(category)}>{category}</button>)}
            </div>
            <div className="skill-directory">
              {skillCategories.map(({ category, skills }) => (
                <section key={category} hidden={selected !== null && selected !== category}>
                  <h3>{category}</h3>
                  <ul>{skills.map((skill) => <li key={skill.name}><SkillBadge className="universe-skill" skill={skill} /></li>)}</ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
