"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Theme = "light" | "dark";

const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

/** Opens the new theme as a circle from the button. */
function revealFrom(button: HTMLElement, apply: () => void) {
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  document
    .startViewTransition(apply)
    .ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 900,
          easing: "cubic-bezier(.65,0,.2,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}

/** Colour fade for browsers without View Transitions. */
function fade(apply: () => void) {
  const root = document.querySelector(".pf");
  root?.classList.add("fade");
  setTimeout(() => root?.classList.remove("fade"), 600);
  apply();
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  // The inline script in the layout has already picked the theme.
  useEffect(() => setTheme(currentTheme()), []);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Storage can be blocked; the theme still changes for this visit.
      }
    };
    if (prefersReducedMotion()) apply();
    else if ("startViewTransition" in document) {
      revealFrom(event.currentTarget, apply);
    } else fade(apply);
  };

  return (
    <button
      type="button"
      className="btn ghost btn-icon"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={toggle}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <g className="sun">
          <circle cx="10" cy="10" r="3.6" />
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4" />
        </g>
        <path
          className="moon"
          d="M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3z"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
