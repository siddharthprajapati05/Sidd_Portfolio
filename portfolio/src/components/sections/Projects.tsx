import { projects } from "~/data/projects";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { ProjectCard } from "~/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="px-4 py-[60px] md:px-6 md:py-[120px]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" subtitle="A selection of my recent work" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={project.featured}
              className={project.id === "ocr-doc-extractor" ? "h-full md:row-span-2" : "h-full"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

