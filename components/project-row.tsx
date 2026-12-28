import Image from "next/image";
import { Copy } from "@/components/copy";
import { DeliveryRoute } from "@/components/drawings/delivery-route";
import { GestureScan } from "@/components/drawings/gesture-scan";
import { VideoCall } from "@/components/drawings/video-call";
import { ArrowIcon, ExternalLink } from "@/components/external-link";
import { Tags } from "@/components/tags";
import type { DrawingName, Project } from "@/lib/schema";

const drawings: Record<DrawingName, React.ComponentType> = {
  "video-call": VideoCall,
  "delivery-route": DeliveryRoute,
  "gesture-scan": GestureScan,
};

export function ProjectRow({ project }: { project: Project }) {
  const Drawing = drawings[project.drawing];

  return (
    <article className="job" data-reveal="">
      {project.imageUrl ? (
        <div className="frame">
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 900px) 100vw, 352px"
            className="art thumb"
          />
        </div>
      ) : (
        <div className={`frame frame-${project.drawing}`}>
          <Drawing />
        </div>
      )}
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
