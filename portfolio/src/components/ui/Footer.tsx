import { ArrowUp, ArrowUpRight } from "lucide-react";
import { personalInfo } from "~/data/personal";

export function Footer() {
  return (
    <footer className="universe-footer">
      <div className="universe-shell footer-inner">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <div>
          {personalInfo.socials.map(({ platform, url }) => (
            <a key={platform} href={url} target="_blank" rel="noopener noreferrer">{platform} <ArrowUpRight size={12} /></a>
          ))}
        </div>
        <a href="#site-top">Back to top <ArrowUp size={13} /></a>
      </div>
    </footer>
  );
}
