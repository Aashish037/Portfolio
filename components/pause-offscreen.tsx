"use client";

import { useEffect } from "react";

/** Pauses the looping drawings and words while they are off the screen. */
export function PauseOffscreen() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("paused", !isIntersecting);
      }
    });
    document
      .querySelectorAll(".frame, .hero-figure, .roll-window")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
