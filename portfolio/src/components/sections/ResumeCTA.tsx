import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "~/data/personal";

export function ResumeCTA() {
  return (
    <section className="universe-shell resume-band">
      <div><h2>Want to know more?</h2><p>Download my resume for a detailed look at my experience, skills, and education.</p></div>
      <a className="universe-button outline" href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" data-magnetic>View Resume <ArrowUpRight size={16} /></a>
    </section>
  );
}
