"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".motion-rise:not(.played)"));
    if (nodes.length === 0) return;

    const groups = new Map<HTMLElement, HTMLElement[]>();
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent) continue;
      const list = groups.get(parent) ?? [];
      list.push(node);
      groups.set(parent, list);
    }
    for (const list of groups.values()) {
      list.forEach((node, index) => {
        node.style.transitionDelay = `${Math.min(index, 8) * 70}ms`;
      });
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          node.classList.add("played");
          const delay = Number.parseFloat(node.style.transitionDelay) || 0;
          timers.push(
            window.setTimeout(() => {
              node.style.transitionDelay = "";
            }, delay + 900),
          );
          io.unobserve(node);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    for (const node of nodes) io.observe(node);
    return () => {
      io.disconnect();
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
