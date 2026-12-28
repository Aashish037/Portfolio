import type { Items } from "./schema";

export type NavLink = { id: string; label: string };

/** Links for the sections that have something to show. */
export function navLinks(items: Items): NavLink[] {
  const has = (count: number, id: string, label: string) =>
    count > 0 ? [{ id, label }] : [];
  return [
    ...has(items.experience.length, "experience", "Experience"),
    ...has(items.projects.length, "work", "Work"),
    ...has(items.skills.length, "skills", "Skills"),
    ...has(
      items.education.length + items.certificates.length,
      "education",
      "Education",
    ),
    { id: "contact", label: "Contact" },
  ];
}
