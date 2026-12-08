"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const NeuralCanvas = dynamic(() => import("~/components/universe/NeuralCanvas"), { ssr: false });

const points = Array.from({ length: 184 }, (_, index) => {
  const y = 1 - (index / 183) * 2;
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  const ring = Math.sqrt(1 - y * y);
  return [250 + Math.cos(angle) * ring * 163, 250 + y * 163, 0.24 + (Math.sin(angle) * ring + 1) * 0.33];
});

export function NeuralScene({ interactive = false }: { interactive?: boolean }) {
  const [load, setLoad] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!interactive || !scene.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: "120px" });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, [interactive]);

  return (
    <div className="neural-scene" ref={scene} aria-hidden="true">
      <svg className="neural-fallback" viewBox="0 0 500 500">
        <circle cx="250" cy="250" r="203" className="neural-guide" />
        <circle cx="250" cy="250" r="175" className="neural-guide" />
        <ellipse cx="250" cy="250" rx="221" ry="82" className="neural-guide" transform="rotate(-28 250 250)" />
        {points.map(([x, y, alpha], index) => {
          const neighbor = points[index + 13];
          return (
            <g key={index} opacity={alpha}>
              {neighbor && index % 2 === 0 && Math.hypot(x - neighbor[0], y - neighbor[1]) < 63 && (
                <line x1={x} y1={y} x2={neighbor[0]} y2={neighbor[1]} stroke="currentColor" opacity=".38" />
              )}
              <circle cx={x} cy={y} r={index % 9 === 0 ? 2.1 : 1.15} fill="currentColor" />
            </g>
          );
        })}
      </svg>
      {load && <NeuralCanvas />}
    </div>
  );
}
