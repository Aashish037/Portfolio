"use client";

import { useEffect, useRef, useState } from "react";
import type { NavLink } from "@/lib/nav";

/** The section whose top has passed 40% of the screen height, or null at the top of the page. */
function currentSection(links: NavLink[]) {
  if (scrollY < 8) return null;
  // Contact is too short to reach the 40% mark on tall screens, so the page end counts as reaching it.
  const pageEnd = document.documentElement.scrollHeight - innerHeight;
  if (scrollY >= pageEnd - 2) return links[links.length - 1].id;
  let current: string | null = null;
  for (const { id } of links) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top < innerHeight * 0.4) {
      current = id;
    }
  }
  return current;
}

/** Desktop nav. The highlight follows the pointer, then rests on the current section. */
export function MainNav({ links }: { links: NavLink[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setActive(currentSection(links));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [links]);

  useEffect(() => {
    if (!pill.current) return;
    const { style } = pill.current;
    const target = hovered ?? active;
    const link =
      target && nav.current?.querySelector<HTMLElement>(`a[href="#${target}"]`);
    if (!link) {
      style.opacity = "0";
      return;
    }
    style.opacity = "1";
    style.width = `${link.offsetWidth}px`;
    style.transform = `translateX(${link.offsetLeft}px)`;
  }, [active, hovered]);

  return (
    <nav
      ref={nav}
      className="desk main-nav"
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
    >
      <span ref={pill} className="pill" aria-hidden="true" />
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={active === link.id ? "true" : undefined}
          onMouseEnter={() => setHovered(link.id)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
