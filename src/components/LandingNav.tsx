"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BtnLabel } from "@/components/BtnLabel";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#investors", label: "For investors" },
  { href: "#faq", label: "FAQ" },
];

/** Floating header: transparent over the hero, glass after the first screen, drawer on mobile. */
export function LandingNav({ signedIn }: { signedIn: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => drawerRef.current?.querySelector<HTMLElement>("a[href]")?.focus(), 250);
    const burger = burgerRef.current;
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
      burger?.focus();
    };
  }, [open]);

  const appHref = signedIn ? "/onboarding" : "/login";

  return (
    <>
      <div className="fixed inset-x-0 top-4 z-40 px-4">
        <header
          className={`site-header mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pr-2 pl-5 ${scrolled ? "is-scrolled" : ""}`}
        >
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link href={appHref} className="btn btn-primary btn-sm">
              <BtnLabel>{signedIn ? "Open app" : "Sign in"}</BtnLabel>
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className={`nav-burger md:hidden ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="landing-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="nav-burger__bar" />
              <span className="nav-burger__bar" />
              <span className="nav-burger__bar" />
            </button>
          </div>
        </header>
      </div>

      <div
        id="landing-drawer"
        ref={drawerRef}
        className={`nav-drawer ${open ? "is-open" : ""}`}
        data-lenis-prevent
        aria-hidden={!open}
      >
        <div className="nav-drawer__backdrop" onClick={() => setOpen(false)} />
        <div className="nav-drawer__sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between pb-3">
            <Logo />
            <button
              type="button"
              className={`nav-burger ${open ? "is-open" : ""}`}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span className="nav-burger__bar" />
              <span className="nav-burger__bar" />
              <span className="nav-burger__bar" />
            </button>
          </div>
          <nav aria-label="Mobile">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-drawer__link"
                style={{ "--i": i } as React.CSSProperties}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <Link
            href={appHref}
            className="btn btn-primary mt-6 w-full"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <BtnLabel>{signedIn ? "Open app" : "Start your pitch"}</BtnLabel>
          </Link>
        </div>
      </div>
    </>
  );
}
