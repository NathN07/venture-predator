"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Client-side parts of the Nova motion system:
 *  - re-runs the scroll-reveal engine (public/js/motion.js) after client navigations
 *  - exclusive accordion groups ([data-accordion])
 *  - Lenis smooth scroll with offset anchor scrolling
 */
export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    // motion.js listens for this event and rescans the page.
    document.dispatchEvent(new Event("astro:page-load"));
  }, [pathname]);

  useEffect(() => {
    // toggle does not bubble, so listen in the capture phase.
    const onToggle = (e: Event) => {
      const detail = e.target;
      if (!(detail instanceof HTMLDetailsElement) || !detail.open) return;
      const group = detail.closest("[data-accordion]");
      if (!group) return;
      group.querySelectorAll("details").forEach((other) => {
        if (other !== detail && other.open) other.removeAttribute("open");
      });
    };
    document.addEventListener("toggle", onToggle, true);
    return () => document.removeEventListener("toggle", onToggle, true);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -96, duration: 1.2 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
