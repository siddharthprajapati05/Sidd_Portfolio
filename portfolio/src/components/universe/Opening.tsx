"use client";

import { useEffect, useState } from "react";

const glyph = [
  "0111011110",
  "1000010001",
  "1000010001",
  "0111011110",
  "0000110000",
  "0000110000",
  "1111010000",
];

const nodes = glyph.flatMap((line, row) => [...line].flatMap((value, column) =>
  value === "1" ? [{ x: column * 12 + 32, y: row * 12 + 24 }] : [],
));

export function Opening() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("neural-intro")) return;
    sessionStorage.setItem("neural-intro", "1");
    const start = requestAnimationFrame(() => setVisible(true));
    const stop = setTimeout(() => setVisible(false), 3000);
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") setVisible(false);
    };
    window.addEventListener("keydown", dismiss);
    return () => {
      cancelAnimationFrame(start);
      clearTimeout(stop);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="opening">
      <div className="opening-mark">
        <svg viewBox="0 0 172 120" aria-hidden="true">
          {nodes.map(({ x, y }, index) => {
            const previous = nodes[index - 1];
            return (
              <g key={index}>
                {previous && Math.hypot(previous.x - x, previous.y - y) < 21 && (
                  <line x1={previous.x} y1={previous.y} x2={x} y2={y} />
                )}
                <circle cx={x} cy={y} r="2.5" style={{
                  "--dx": `${Math.sin(index * 3.7) * 100}px`,
                  "--dy": `${Math.cos(index * 7.1) * 85}px`,
                } as React.CSSProperties} />
              </g>
            );
          })}
        </svg>
        <span className="eyebrow">Neural Universe</span>
        <div className="opening-progress" aria-hidden="true" />
      </div>
      <button className="text-link" onClick={() => setVisible(false)}>Skip intro</button>
    </div>
  );
}
