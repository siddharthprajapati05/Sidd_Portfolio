"use client";

import { useEffect } from "react";

export function ProjectScroll() {
  useEffect(() => {
    const root = document.getElementById("projects");
    const track = root?.querySelector<HTMLElement>(".project-track");
    const viewport = root?.querySelector<HTMLElement>(".project-viewport");
    if (!root || !track || !viewport) return;
    const panels = [...track.querySelectorAll<HTMLElement>(".exhibit")];
    const links = [...root.querySelectorAll<HTMLAnchorElement>(".project-index a")];
    if (panels.length < 2) return;
    const media = matchMedia("(min-width: 1100px) and (min-height: 780px) and (prefers-reduced-motion: no-preference)");
    let disposed = false;
    let cleanup = () => {};

    async function activate() {
      cleanup();
      cleanup = () => {};
      if (!media.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !media.matches || !root || !track || !viewport || root.dataset.horizontal) return;
      gsap.registerPlugin(ScrollTrigger);
      root.dataset.horizontal = "true";
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const runway = () => distance() * 0.8;
      const measure = () => root.style.setProperty("--runway", `${runway()}px`);
      const select = (index: number) => {
        panels.forEach((panel, i) => panel.dataset.current = String(i === index));
        links.forEach((link, i) => i === index ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current"));
      };
      measure();
      select(0);
      const trackMotion = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector(".project-runway"),
          start: "top top+=76",
          end: () => `+=${runway()}`,
          scrub: true,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
          onUpdate: ({ progress }) => select(Math.round(progress * (panels.length - 1))),
        },
      });
      const go = (index: number, smooth = true) => {
        const start = trackMotion.scrollTrigger?.start;
        if (start === undefined || start < 0) return;
        window.scrollTo({ top: start + index / (panels.length - 1) * runway(), behavior: smooth ? "smooth" : "instant" });
      };
      const onClick = (event: MouseEvent) => {
        const link = (event.target as HTMLElement).closest("a");
        const index = links.indexOf(link as HTMLAnchorElement);
        if (index < 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        history.replaceState(null, "", links[index].hash);
        go(index);
      };
      const onFocus = (event: FocusEvent) => {
        const panel = (event.target as HTMLElement).closest(".exhibit");
        if (!panel) return;
        const index = panels.indexOf(panel as HTMLElement);
        if (index >= 0 && panels[index].dataset.current !== "true") go(index, false);
      };
      const onHash = () => {
        const index = panels.findIndex(({ id }) => `#${id}` === location.hash);
        if (index >= 0) go(index, false);
      };
      onHash();
      root.addEventListener("click", onClick);
      root.addEventListener("focusin", onFocus);
      window.addEventListener("hashchange", onHash);
      cleanup = () => {
        trackMotion.scrollTrigger?.kill();
        trackMotion.kill();
        gsap.set(track, { clearProps: "transform" });
        delete root.dataset.horizontal;
        root.style.removeProperty("--runway");
        for (const panel of panels) delete panel.dataset.current;
        for (const link of links) link.removeAttribute("aria-current");
        root.removeEventListener("click", onClick);
        root.removeEventListener("focusin", onFocus);
        window.removeEventListener("hashchange", onHash);
      };
    }

    void activate();
    media.addEventListener("change", activate);
    return () => {
      disposed = true;
      cleanup();
      media.removeEventListener("change", activate);
    };
  }, []);
  return null;
}
