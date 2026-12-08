"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { NeuralScene } from "~/components/universe/NeuralScene";
import { Opening } from "~/components/universe/Opening";

export function Hero() {
  const [copyStatus, setCopyStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Unable to copy email");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyStatus(""), 2400);
  }

  return (
    <section id="hero" className="universe-hero">
      <Opening />
      <div className="hero-grid" aria-hidden="true" />
      <div className="universe-shell hero-frame">
        <div className="hero-neural">
          <NeuralScene interactive />
          <span className="scene-label scene-label-top"><i /> Neural particle field</span>
          <span className="scene-label scene-label-bottom">Fig. 01 / Neural Universe</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-intro"><span /> Neural Universe</p>
          <h1 className="hero-name" aria-label={personalInfo.name}>
            {personalInfo.name.split(" ").map((word, line) => (
              <span className="hero-word" key={word} aria-hidden="true">
                {[...word].map((char, index) => (
                  <span key={index} style={{ "--delay": `${(line * 9 + index) * 23}ms` } as React.CSSProperties}>{char}</span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-role">{personalInfo.title}</p>
          <p className="hero-description">I build and craft digital experiences that deliver <em>real impact</em>.</p>
          <p className="hero-tagline">{personalInfo.tagline}</p>
          <div className="hero-actions">
            <a className="universe-button primary" data-magnetic href="#projects">Explore Projects <ArrowDownRight size={17} /></a>
            <a className="universe-button outline" data-magnetic href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">View Resume <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-socials">
            {personalInfo.socials.filter(({ platform }) => platform === "GitHub" || platform === "LinkedIn").map(({ platform, url }) =>
              <a key={platform} href={url} target="_blank" rel="noopener noreferrer">{platform} <ArrowUpRight size={12} /></a>,
            )}
            <button onClick={copyEmail}>{copyStatus === "Email copied" ? <Check size={13} /> : <Copy size={13} />}{personalInfo.email}</button>
            <span className="sr-only" role="status">{copyStatus}</span>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#about"><ArrowDown size={16} /> Scroll to explore</a>
          <a href="#contact">Let&apos;s Connect <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </section>
  );
}
