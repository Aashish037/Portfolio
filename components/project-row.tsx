import { DeliveryRoute } from "@/components/drawings/delivery-route";
import { GestureScan } from "@/components/drawings/gesture-scan";
import { VideoCall } from "@/components/drawings/video-call";
import { ArrowIcon, ExternalLink } from "@/components/external-link";
import { Tags } from "@/components/tags";
import type { DrawingName, Project } from "@/lib/content";

const drawings: Record<DrawingName, React.ComponentType> = {
  "video-call": VideoCall,
  "delivery-route": DeliveryRoute,
  "gesture-scan": GestureScan,
};

export function ProjectRow({ project }: { project: Project }) {
  const Drawing = drawings[project.drawing];

  return (
    <article className="job" data-reveal="">
      <div className={`frame frame-${project.drawing}`}>
        <Drawing />
      </div>
      <div className="job-text">
        <h3 className="title">{project.title}</h3>
        <p className="pretty">{project.summary}</p>
        <p className="pretty">
          <strong className="result">{project.result.strong}</strong>{" "}
          {project.result.rest}
        </p>
        <Tags tags={project.tags} />
        <ExternalLink href={project.link.href} className="job-link">
          <span className="ul">{project.link.label}</span>
          <ArrowIcon />
        </ExternalLink>
      </div>
    </article>
  );
}
