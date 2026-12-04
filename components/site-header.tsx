"use client";

import Link from "next/link";
import { FolderOpen, House, Mail, Sparkles, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { withBasePath } from "@/data/site-path";

const navigation = [
  { label: "Home", id: "home", Icon: House },
  { label: "About Me", id: "about", Icon: UserRound },
  { label: "Projects", id: "projects", Icon: FolderOpen },
  { label: "Skills", id: "skills", Icon: Sparkles },
  { label: "Contact", id: "contact", Icon: Mail },
];

export function SiteHeader() {
  const [active, setActive] = useState("home");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    let frame = 0;
    let headerHeight = 0;

    function update() {
      frame = 0;
      const threshold = Math.max(headerHeight + 24, window.innerHeight * 0.35);
      const visible = navigation.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= threshold;
      });
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom && document.getElementById("contact") ? "contact" : (visible.at(-1)?.id ?? "home"));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const sizeObserver = new ResizeObserver(() => {
      headerHeight = header.offsetHeight;
      root.style.setProperty("--header-height", `${headerHeight}px`);
      scheduleUpdate();
    });
    sizeObserver.observe(header);
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      sizeObserver.disconnect();
      root.style.removeProperty("--header-height");
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="container site-nav" aria-label="Main navigation">
        <Link className="wordmark" href="/#home">
          <span className="wordmark-symbol" aria-hidden="true">{profile.initials}</span>
          {profile.name}
        </Link>
        <ul className="nav-links">
          {navigation.map(({ label, id, Icon }) => (
            <li key={id}>
              <a href={withBasePath(`/#${id}`)} aria-current={active === id ? "location" : undefined}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
