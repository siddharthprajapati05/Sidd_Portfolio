"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { Counter } from "~/components/universe/Counter";

const stats = [
  { value: "700+", label: "DSA Problems" },
  { value: "5+", label: "Projects Delivered" },
  { value: "10+", label: "Certificates" },
];

export function About({ profileImages = [] }: { profileImages?: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  useEffect(() => {
    if (paused || reduce || profileImages.length < 2) return;
    const interval = setInterval(() => {
      if (!document.hidden && frame.current) {
        const rect = frame.current.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) setIndex((value) => (value + 1) % profileImages.length);
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [paused, reduce, profileImages.length]);

  return (
    <section id="about" className="universe-section about-section">
      <div className="universe-shell">
        <div className="about-editorial">
          <figure className="portrait">
            <div className="portrait-frame" ref={frame} data-entrance>
              <AnimatePresence initial={false}>
                {profileImages[index] && (
                  <motion.div
                    className="portrait-image"
                    key={profileImages[index]}
                    initial={{ opacity: reduce ? 1 : 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.55 }}
                    style={{ y: reduce ? 0 : parallax }}
                  >
                    <Image src={profileImages[index]} alt={`${personalInfo.name}, profile photo ${index + 1}`} fill sizes="(max-width: 720px) 88vw, 37vw" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <figcaption>
              <span>{personalInfo.name} / {personalInfo.location}</span>
              {profileImages.length > 1 && <span className="portrait-controls">
                {profileImages.map((path, number) => <button key={path} aria-label={`Show profile photo ${number + 1}`} aria-pressed={number === index} onClick={() => { setIndex(number); setPaused(true); }} />)}
                {!reduce && <button className="portrait-pause" onClick={() => setPaused((value) => !value)}>{paused ? "Play" : "Pause"}</button>}
              </span>}
            </figcaption>
          </figure>
          <div className="about-copy section-intro">
            <p className="eyebrow">Profile</p>
            <h2 data-entrance>About Me<span>.</span></h2>
            {personalInfo.bio.split("\n\n").map((paragraph) => (
              <p data-entrance className="about-paragraph" key={paragraph}>
                {paragraph.split(/(AI\/ML|Generative AI|LLMs|Deep Learning|Full-Stack Development|model fine-tuning|RAG|NLP)/g).map((part, index) =>
                  index % 2 ? <strong key={index}>{part}</strong> : part,
                )}
              </p>
            ))}
          </div>
        </div>
        <div className="about-stats">
          {stats.map(({ value, label }) => <div key={label}><strong><Counter value={value} /></strong><span>{label}</span></div>)}
          <a href="#achievements"><strong>2026 <ArrowUpRight size={19} /></strong><span>Research Paper Accepted · INDIACOM 2026</span></a>
        </div>
      </div>
    </section>
  );
}
