"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Brand } from "./Brand";
import { site, waLink } from "../lib/content";

const links = [
  { href: "/", hash: "top", label: "Home" },
  { href: "/#about", hash: "about", label: "About" },
  { href: "/#capabilities", hash: "capabilities", label: "Capabilities" },
  { href: "/#projects", hash: "projects", label: "Projects" },
  { href: "/blog", hash: "blog", label: "Blog" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string>("top");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 40);
      headerRef.current?.style.setProperty("--progress", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  // Scroll-spy: tracks which home-page section is on screen. Only runs on the home route.
  useEffect(() => {
    if (pathname !== "/") { setSection("top"); return; }
    const ids = ["about", "capabilities", "projects"];
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;
    const compute = () => {
      const trigger = window.innerHeight * 0.35;
      let current = "top";
      for (const n of nodes) {
        const top = n.getBoundingClientRect().top;
        if (top - trigger <= 0) current = n.id;
      }
      // Once we are within ~120px of the bottom of the page, clear the highlight so nothing is pinned
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        // keep whatever section is last
      }
      setSection(current);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => { window.removeEventListener("scroll", compute); window.removeEventListener("resize", compute); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", open);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (l: { href: string; hash: string }) => {
    if (l.href === "/blog") return pathname.startsWith("/blog");
    if (pathname !== "/") return l.href === "/" && false; // outside home, no home-anchor is active
    return section === l.hash;
  };

  return (
    <>
      <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
        <Brand />
        <nav className="main-nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l) ? "is-active" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="/contact" onClick={() => setOpen(false)}><span>Start a project</span><Arrow /></a>
          <button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-panel" onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
        <span className="scroll-progress" aria-hidden="true" />
      </header>
      <div id="mobile-panel" className={`mobile-panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties} className={isActive(l) ? "is-active" : undefined} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span>0{i + 1}</span>{l.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-panel-foot">
          <a href={site.phoneHref} tabIndex={open ? 0 : -1}>{site.phone}</a>
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          <a href={waLink()} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>WhatsApp <Arrow /></a>
        </div>
      </div>
    </>
  );
}
