"use client";

import { useEffect, useRef, useState } from "react";
import { MainNav } from "@/components/main-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavLink } from "@/lib/nav";

type HeaderProps = { name: string; resume: string; links: NavLink[] };

export function Header({ name, resume, links }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href="#top" className="brand">
          {name}
        </a>
        <MainNav links={links} />
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn solid desk btn-small" href={resume}>
            Resume
          </a>
          <button
            ref={menuButton}
            type="button"
            className="btn ghost phone btn-small btn-menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div className="read" aria-hidden="true" />
      <nav
        id="menu"
        className="phone phone-menu"
        aria-label="Menu"
        hidden={!open}
      >
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={close}>
            {link.label}
          </a>
        ))}
        <a href={resume} className="accent" onClick={close}>
          Resume
        </a>
      </nav>
    </header>
  );
}
