import Image from "next/image";
import { ArrowDownRight, ArrowRight, Braces, Database, FileText, GitBranch, Layers3, ScanLine, Sparkles, Video } from "lucide-react";
import type { Project } from "~/types/data";

const pipelines = {
  mgrs: {
    name: "Multilingual grievance triage",
    stages: [
      ["Complaint", "पानी की आपूर्ति बंद है", FileText],
      ["Normalize", "Language detection → translation", ScanLine],
      ["Predict", "IndicBERTv2 · category + urgency", GitBranch],
      ["Route", "Department assignment → SLA", ArrowDownRight],
    ],
  },
  ziva: {
    name: "Image-to-video generation",
    stages: [
      ["Product input", "Reference photo + creative prompt", FileText],
      ["Ad image", "Multimodal image generation", Sparkles],
      ["Motion", "Image-to-video generation", Video],
      ["Deliver", "Cloudinary media storage", Layers3],
    ],
  },
  "ocr-doc-extractor": {
    name: "OCR correction and structured output",
    stages: [
      ["Noisy OCR", "D0B: 2OO1-O4-I2", ScanLine],
      ["Frozen backbone", "Qwen2.5 · 4-bit NF4", Layers3],
      ["Trainable adapters", "QLoRA · 1.18% of parameters", GitBranch],
      ["Structured JSON", '{ "dob": "2001-04-12" }', Braces],
    ],
  },
  lexarag: {
    name: "Retrieval-augmented generation",
    stages: [
      ["Sources", "News URLs + uploaded PDFs", FileText],
      ["Index", "500-character chunks → 768D vectors", Layers3],
      ["Retrieve", "FAISS similarity search · top 5", Database],
      ["Respond", "Gemini · grounded answers + citations", Sparkles],
    ],
  },
  "retail-analytics": {
    name: "Schema-grounded Text-to-SQL",
    stages: [
      ["Question", "What is the monthly revenue trend?", FileText],
      ["Generate SQL", "Gemini · schema-grounded query", Braces],
      ["Read-only query", "PostgreSQL · indexes + partition pruning", Database],
      ["Analyze", "Results → recommendations", ArrowDownRight],
    ],
  },
} as const;

export function ProjectVisual({ project, media = false }: { project: Project; media?: boolean }) {
  const pipeline = pipelines[project.id as keyof typeof pipelines];
  if (!pipeline) return null;

  return (
    <figure className={`project-visual visual-${project.id}`}>
      {media && project.id === "ocr-doc-extractor" && project.image && (
        <div className="project-art">
          <Image src={project.image} alt="Document field extractor project artwork" fill sizes="(min-width: 1000px) 45vw, 92vw" />
        </div>
      )}
      <figcaption><span>{pipeline.name}</span><span>Illustrative workflow</span></figcaption>
      <div className="pipeline">
        <svg className="pipeline-trace" viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 15 0 V 300" pathLength="100" />
          <path d="M 15 0 V 300" pathLength="100" />
        </svg>
        {pipeline.stages.map(([name, description, Icon], index) => (
          <div className="pipeline-stage" style={{ "--stage": index } as React.CSSProperties} key={name}>
            <span className="pipeline-icon"><Icon size={17} aria-hidden="true" /></span>
            <div><span className="pipeline-name">{name}</span><span className="pipeline-description">{description}</span></div>
            {index < pipeline.stages.length - 1 && <ArrowRight className="pipeline-arrow" size={13} aria-hidden="true" />}
          </div>
        ))}
      </div>
    </figure>
  );
}
