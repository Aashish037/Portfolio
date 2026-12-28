import { Tags } from "@/components/tags";
import type { Skill } from "@/lib/content";

export function SkillRow({ skill }: { skill: Skill }) {
  return (
    <div className="skill" data-reveal="">
      <h3>{skill.title}</h3>
      <Tags tags={skill.tags} />
      <p className="note">{skill.note}</p>
    </div>
  );
}
