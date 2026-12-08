"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const NeuralCanvas = dynamic(() => import("~/components/universe/NeuralCanvas"), { ssr: false });

const points = Array.from({ length: 184 }, (_, index) => {
  const y = 1 - (index / 183) * 2;
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  const ring = Math.sqrt(1 - y * y);
  // Normalize SVG attributes before hydration. JavaScript engines can round
  // trigonometric results differently at full floating-point precision.
  return {
    x: Math.round((250 + Math.cos(angle) * ring * 163) * 1000),
    y: Math.round((250 + y * 163) * 1000),
    opacity: (0.24 + (Math.sin(angle) * ring + 1) * 0.33).toFixed(4),
  };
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
        {points.map(({ x, y, opacity }, index) => {
          const neighbor = points[index + 13];
          return (
            <g key={index} opacity={opacity}>
              {neighbor && index % 2 === 0 && (x - neighbor.x) ** 2 + (y - neighbor.y) ** 2 < 63000 ** 2 && (
                <line x1={x / 1000} y1={y / 1000} x2={neighbor.x / 1000} y2={neighbor.y / 1000} stroke="currentColor" opacity=".38" />
              )}
              <circle cx={x / 1000} cy={y / 1000} r={index % 9 === 0 ? 2.1 : 1.15} fill="currentColor" />
            </g>
          );
        })}
      </svg>
      {load && <NeuralCanvas />}
    </div>
  );
}
