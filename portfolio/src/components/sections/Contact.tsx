import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { NeuralScene } from "~/components/universe/NeuralScene";

export function Contact() {
  return (
    <section id="contact" className="universe-section contact-section">
      <div className="contact-field"><NeuralScene /></div>
      <div className="universe-shell">
        <div className="section-intro">
          <p className="eyebrow"><MapPin size={13} /> {personalInfo.location}</p>
          <h2 data-entrance>Get in Touch<span>.</span></h2>
          <p>Have a project in mind or just want to say hello?</p>
        </div>
        <a className="contact-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email} <ArrowUpRight aria-hidden="true" /></a>
        <div className="contact-actions">
          <a className="universe-button primary" href={`mailto:${personalInfo.email}`} data-magnetic>Send me an email <ArrowUpRight size={17} /></a>
          <a className="universe-button outline" href={personalInfo.resumeUrl} download data-magnetic>Download Resume <Download size={16} /></a>
        </div>
        <div className="contact-socials">
          {personalInfo.socials.map(({ platform, url }) => <a key={platform} href={url} target="_blank" rel="noopener noreferrer">{platform} <ArrowUpRight size={14} /></a>)}
        </div>
      </div>
    </section>
  );
}
