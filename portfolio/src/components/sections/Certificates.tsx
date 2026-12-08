import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "~/data/certificates";

export function Certificates() {
  return (
    <section id="certificates" className="universe-section credentials-section">
      <div className="universe-shell timeline-shell">
        <div className="section-intro timeline-intro">
          <p className="eyebrow">Credentials · Achievements · Learning</p>
          <h2 data-entrance>Certificates<span>.</span></h2>
        </div>
        <ul className="credential-list">
          {certificates.map((cert) => (
            <li key={cert.id} data-entrance>
              <a href={cert.url} target="_blank" rel="noopener noreferrer">
                {cert.image && <span className="credential-image"><Image fill sizes="(max-width: 600px) 68px, 108px" src={cert.image} alt={cert.title} /></span>}
                <div><p className="eyebrow">{cert.issuer} · {cert.date}</p><h3>{cert.title}</h3></div>
                <ArrowUpRight aria-hidden="true" size={19} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
