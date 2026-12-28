import { Copy } from "@/components/copy";
import { ArrowIcon, ExternalLink } from "@/components/external-link";
import { ProjectThumb } from "@/components/project-thumb";
import { Tags } from "@/components/tags";
import type { Project } from "@/lib/schema";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="job" data-reveal="">
      <ProjectThumb project={project} />
      <div className="job-text">
        <h3 className="title">{project.title}</h3>
        <p className="pretty">
          <Copy text={project.summary} />
        </p>
        {(project.resultStrong || project.resultText) && (
          <p className="pretty">
            <strong className="result">{project.resultStrong}</strong>{" "}
            {project.resultText}
          </p>
        )}
        {project.tags.length > 0 && <Tags tags={project.tags} />}
        {project.linkHref && (
          <ExternalLink href={project.linkHref} className="job-link">
            <span className="ul">{project.linkLabel}</span>
            <ArrowIcon />
          </ExternalLink>
        )}
      </div>
    </article>
  );
}
