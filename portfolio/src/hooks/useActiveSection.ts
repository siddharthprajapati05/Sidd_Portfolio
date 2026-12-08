"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    const sections = sectionIds.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    if (!sections.length) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const marker = Math.min(innerHeight * 0.36, 250);
      const current = sections.reduce((active, section) => section.getBoundingClientRect().top <= marker ? section : active);
      setActiveSection(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);
  return activeSection;
}
