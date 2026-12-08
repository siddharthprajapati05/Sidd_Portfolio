"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, LineSegments,
  PerspectiveCamera, Points, Scene, ShaderMaterial, Vector2, WebGLRenderer,
} from "three";

// A deterministic distribution keeps both the neural structure and the links stable.
function noise(index: number) {
  const value = Math.sin(index * 127.1 + 4.7) * 43758.5453;
  return value - Math.floor(value);
}

const vertexShader = `
  attribute float seed;
  uniform float time, spread, pixelRatio;
  varying float glow;
  void main() {
    float wave = sin(time * 1.5 + seed * 6.283);
    vec3 p = position * (1.0 + spread * (0.3 + seed * 0.65) + 0.025 * wave);
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = (2.0 + seed * seed * 2.7) * pixelRatio * 3.5 / -view.z;
    glow = (0.36 + 0.30 * seed + 0.26 * pow(max(wave, 0.0), 7.0)) * (1.0 - spread * 0.75);
  }
`;

const particleShader = `
  uniform vec3 tint;
  varying float glow;
  void main() {
    float r = distance(gl_PointCoord, vec2(0.5));
    gl_FragColor = vec4(tint + vec3(0.30 * (1.0 - smoothstep(0.0, 0.28, r))), glow * (1.0 - smoothstep(0.08, 0.5, r)));
  }
`;

const lineShader = `
  uniform vec3 tint;
  varying float glow;
  void main() { gl_FragColor = vec4(tint, glow * 0.21); }
`;

export default function NeuralCanvas() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(pointer: coarse)").matches || navigator.hardwareConcurrency <= 4;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    const scene = new Scene();
    const camera = new PerspectiveCamera(39, 1, 0.1, 30);
    camera.position.z = 4.65;
    const group = new Group();
    scene.add(group);
    const count = compact ? 900 : 3200;
    const vertices: number[] = [];
    const seeds: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const angle = golden * i + 0.13 * Math.sin(i * 0.7);
      const surface = Math.sqrt(1 - y * y);
      const radius = 1.33 * (0.64 + 0.36 * Math.pow(noise(i), 0.32));
      vertices.push(Math.cos(angle) * surface * radius, y * radius, Math.sin(angle) * surface * radius);
      seeds.push(noise(i + count));
    }
    const connections: number[] = [];
    const linkSeeds: number[] = [];
    for (let i = 0; i < count - 55; i += compact ? 4 : 3) {
      const peer = i + (i % 2 ? 21 : 55);
      const a = i * 3;
      const b = peer * 3;
      const distance = Math.hypot(vertices[a] - vertices[b], vertices[a + 1] - vertices[b + 1], vertices[a + 2] - vertices[b + 2]);
      if (distance > 0.37) continue;
      connections.push(...vertices.slice(a, a + 3), ...vertices.slice(b, b + 3));
      linkSeeds.push(seeds[i], seeds[peer]);
    }
    const uniforms = { time: { value: 0 }, spread: { value: 0 }, pixelRatio: { value: 1 }, tint: { value: new Color("#69c8ff") } };
    const createGeometry = (positions: number[], values: number[]) => {
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
      geometry.setAttribute("seed", new BufferAttribute(new Float32Array(values), 1));
      return geometry;
    };
    const points = new Points(createGeometry(vertices, seeds), new ShaderMaterial({
      uniforms, vertexShader, fragmentShader: particleShader, transparent: true, depthWrite: false, blending: AdditiveBlending,
    }));
    const lines = new LineSegments(createGeometry(connections, linkSeeds), new ShaderMaterial({
      uniforms, vertexShader, fragmentShader: lineShader, transparent: true, depthWrite: false, blending: AdditiveBlending,
    }));
    group.add(points, lines);
    element.appendChild(renderer.domElement);

    let visible = false;
    let lost = false;
    let frame = 0;
    let lastRender = 0;
    const pointer = new Vector2();
    const draw = (now: number) => {
      if (!lost) renderer.render(scene, camera);
      lastRender = now;
    };
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height || lost) return;
      const dpr = Math.min(devicePixelRatio, compact ? 1.15 : 1.6);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      uniforms.pixelRatio.value = dpr;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw(performance.now());
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastRender < (compact ? 32 : 15)) return;
      const progress = Math.min(1, Math.max(0, -element.getBoundingClientRect().top / innerHeight));
      uniforms.time.value = now * 0.001;
      uniforms.spread.value += (progress - uniforms.spread.value) * 0.065;
      group.rotation.x += (pointer.y * 0.34 + 0.18 - group.rotation.x) * 0.035;
      group.rotation.y += (now * 0.00011 + pointer.x * 0.49 - group.rotation.y) * 0.035;
      draw(now);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !reduced.matches && !lost) frame = requestAnimationFrame(tick);
      else if (reduced.matches) {
        uniforms.spread.value = 0;
        draw(performance.now());
      }
    };
    const move = (event: PointerEvent) => {
      if (!visible || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1).clampScalar(-1, 1);
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      element.removeAttribute("data-rendering");
      update();
    };
    const onRestored = () => {
      lost = false;
      resize();
      element.dataset.rendering = "true";
      update();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const sizing = new ResizeObserver(resize);
    intersection.observe(element);
    sizing.observe(element);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    window.addEventListener("pointermove", move, { passive: true });
    renderer.domElement.addEventListener("webglcontextlost", onLost);
    renderer.domElement.addEventListener("webglcontextrestored", onRestored);
    resize();
    element.dataset.rendering = "true";

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      sizing.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onRestored);
      points.geometry.dispose();
      lines.geometry.dispose();
      points.material.dispose();
      lines.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      element.removeAttribute("data-rendering");
    };
  }, []);

  return <div className="neural-canvas" ref={host} />;
}
