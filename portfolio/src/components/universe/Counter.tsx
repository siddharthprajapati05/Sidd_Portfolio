"use client";

import { useEffect, useRef } from "react";

export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    const amount = Number.parseInt(value, 10);
    if (!element || Number.isNaN(amount) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const suffix = value.replace(/^\d+/, "");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 850, 1);
        element.textContent = `${Math.round((1 - (1 - progress) ** 3) * amount)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value]);

  return <><span className="sr-only">{value}</span><span ref={ref} aria-hidden="true">{value}</span></>;
}
