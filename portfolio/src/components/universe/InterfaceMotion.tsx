"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function InterfaceMotion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -9% 0px" });
    document.querySelectorAll("[data-entrance]").forEach((element) => observer.observe(element));

    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => observer.disconnect();
    let active: HTMLElement | undefined;
    function clear() {
      active?.style.removeProperty("--magnet-x");
      active?.style.removeProperty("--magnet-y");
      active = undefined;
    }
    function move(event: PointerEvent) {
      const item = (event.target as HTMLElement).closest?.<HTMLElement>("[data-magnetic]");
      if (item !== active) clear();
      if (!item) return;
      active = item;
      const rect = item.getBoundingClientRect();
      item.style.setProperty("--magnet-x", `${(event.clientX - rect.left - rect.width / 2) * 0.13}px`);
      item.style.setProperty("--magnet-y", `${(event.clientY - rect.top - rect.height / 2) * 0.19}px`);
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      observer.disconnect();
      clear();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clear);
    };
  }, [path]);
  return null;
}
