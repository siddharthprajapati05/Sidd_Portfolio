/* eslint-disable @next/next/no-img-element */
import {
  BookOpen,
  BrainCircuit,
  Database,
  GitBranch,
  KeyRound,
  Network,
  Plug,
  ScanSearch,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "~/lib/cn";
import type { Skill } from "~/types/data";

const skillSymbols: Partial<Record<string, LucideIcon>> = {
  SQL: Database,
  "Generative AI": Sparkles,
  LLMs: BrainCircuit,
  RAG: BookOpen,
  "LoRA/PEFT": GitBranch,
  FAISS: ScanSearch,
  "Vector Search": ScanSearch,
  "REST APIs": Server,
  "JWT Authentication": KeyRound,
  RBAC: ShieldCheck,
  "API Integration": Plug,
  Alembic: Workflow,
  "Schema/ERD Design": Network,
};

interface SkillBadgeProps {
  skill: Skill;
  className?: string;
}

export function SkillBadge({ skill, className }: SkillBadgeProps) {
  const Symbol = skillSymbols[skill.name];

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-2.5 py-2 transition-colors hover:bg-white/10 hover:border-white/20",
        className
      )}
    >
      {skill.icon ? (
        <img
          src={skill.icon}
          alt=""
          width={18}
          height={18}
          className="shrink-0"
          loading="lazy"
        />
      ) : Symbol && (
        <Symbol aria-hidden="true" size={18} className="shrink-0 text-indigo-300" />
      )}
      <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
    </div>
  );
}
