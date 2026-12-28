"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Raises [data-reveal] elements in once, as they enter the screen. Nothing is hidden before that. */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (prefersReducedMotion() || scrollY < 8) continue;
          entry.target.animate(
            [
              { opacity: 0, transform: "translateY(40px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 850,
              delay: 90 * order++,
              fill: "backwards",
              easing: "cubic-bezier(.16,.9,.2,1)",
            },
          );
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
