"use client";

import { motion } from "framer-motion";
import { projects } from "~/data/projects";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { ProjectCard } from "~/components/ui/ProjectCard";
import { staggerContainer, staggerItem } from "~/lib/motion";

export function Projects() {
  const mainProjects = projects.filter((p) => p.featured);
  const secondaryProjects = projects.filter((p) => !p.featured);

  return (
    <AnimatedSection id="projects">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" subtitle="A selection of my recent work" />

        {/* Top row: 2 main projects side by side */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 grid-cols-1 md:grid-cols-2"
        >
          {mainProjects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} featured className="h-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom row: 3 equal columns */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 grid-cols-1 md:grid-cols-3 mt-6"
        >
          {secondaryProjects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} className="h-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

