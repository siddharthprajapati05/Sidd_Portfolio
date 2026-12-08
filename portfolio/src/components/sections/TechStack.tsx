"use client";

import { skillCategories } from "~/data/skills";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { SkillBadge } from "~/components/ui/SkillBadge";

export function TechStack() {
  return (
    <AnimatedSection id="skills">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="A collection of technologies I'm proficient with, from languages to frameworks and tools"
        />
        <div className="space-y-10">
          {skillCategories.map((category) => (
            <div key={category.category}>
              <h3 className="mb-4 text-lg font-semibold text-zinc-200">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
