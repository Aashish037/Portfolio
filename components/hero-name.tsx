"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const REACH = 160; // How far from the pointer, in px, letters react

const letterDelay = (name: string, index: number) => {
  const pastSpace = index > name.indexOf(" ");
  const seconds = index * 0.03 - (pastSpace ? 0.01 : 0);
  return `calc(var(--intro) + ${seconds.toFixed(2)}s)`;
};

/** The name rises letter by letter, and letters thin out near the pointer. */
export function HeroName({ name }: { name: string }) {
  const heading = useRef<HTMLHeadingElement>(null);

  const setWeights = (weightOf: (letter: HTMLElement) => number) => {
    heading.current?.querySelectorAll<HTMLElement>(".ltr").forEach((letter) => {
      letter.style.fontWeight = String(weightOf(letter));
    });
  };

  const onMouseMove = (event: React.MouseEvent) => {
    if (prefersReducedMotion()) return;
    setWeights((letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2));
      return Math.round(300 + 300 * Math.min(1, distance / REACH));
    });
  };

  return (
    <h1
      ref={heading}
      className="hero-name"
      aria-label={name}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setWeights(() => 600)}
    >
      <span aria-hidden="true">
        {[...name].map((letter, i) =>
          letter === " " ? (
            <span key={i} className="hero-gap" />
          ) : (
            <span
              key={i}
              className="ltr"
              style={{ animationDelay: letterDelay(name, i) }}
            >
              {letter}
            </span>
          ),
        )}
      </span>
    </h1>
  );
}
