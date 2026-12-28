import { Tags } from "@/components/tags";
import type { Skill } from "@/lib/schema";

export function SkillRow({ skill }: { skill: Skill }) {
  return (
    <div className="skill" data-reveal="">
      <h3>{skill.title}</h3>
      <Tags tags={skill.tags} />
      {skill.note && <p className="note">{skill.note}</p>}
    </div>
  );
}
