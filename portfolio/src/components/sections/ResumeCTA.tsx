"use client";

import { FileText } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AnimatedSection } from "~/components/ui/AnimatedSection";

export function ResumeCTA() {
  return (
    <AnimatedSection className="text-center">
      <div className="mx-auto max-w-3xl rounded-2xl p-10 md:p-14 bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] relative overflow-hidden">
        {/* Subtle bottom accent glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#fafafa]">
            Want to know more<span className="text-indigo-400">?</span>
          </h2>
          <p className="mt-4 text-[#a1a1aa] text-lg">
            Download my resume for a detailed look at my experience, skills,
            and education.
          </p>
          <div className="mt-8">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium text-indigo-400 rounded-lg border border-indigo-500/25 bg-indigo-500/[0.06] transition-all duration-300 hover:bg-indigo-500/10 hover:border-indigo-500/40 hover:text-indigo-300"
            >
              <FileText size={18} />
              View Resume
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
