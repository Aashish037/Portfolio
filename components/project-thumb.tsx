import Image from "next/image";
import { DeliveryRoute } from "@/components/drawings/delivery-route";
import { DeployLog } from "@/components/drawings/deploy-log";
import { GestureScan } from "@/components/drawings/gesture-scan";
import { VideoCall } from "@/components/drawings/video-call";
import type { DrawingName, Project } from "@/lib/schema";

const drawings: Record<DrawingName, React.ComponentType> = {
  "video-call": VideoCall,
  "delivery-route": DeliveryRoute,
  "gesture-scan": GestureScan,
  "deploy-log": DeployLog,
};

/** A real screenshot, moving slowly inside a browser window or a phone. */
function Device({ project }: { project: Project }) {
  const isPhone = project.imageStyle === "phone";
  // Width and height only set the shape until the file loads; the CSS sizes the picture.
  const [width, height] = isPhone ? [360, 780] : [1600, 900];

  return (
    <div className={`frame frame-${project.imageStyle}`}>
      <div className="stage art">
        <div className={`device-${project.imageStyle}`}>
          {!isPhone && <div className="browser-bar" aria-hidden="true" />}
          <div className="screen">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              width={width}
              height={height}
              sizes={
                isPhone
                  ? "(max-width: 900px) 50vw, 180px"
                  : "(max-width: 900px) 120vw, 440px"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** The picture beside a project: its screenshot, or a drawing when there is none. */
export function ProjectThumb({ project }: { project: Project }) {
  if (!project.imageUrl) {
    const Drawing = drawings[project.drawing];
    return (
      <div className={`frame frame-${project.drawing}`}>
        <Drawing />
      </div>
    );
  }
  if (project.imageStyle !== "full") return <Device project={project} />;
  return (
    <div className="frame">
      <Image
        src={project.imageUrl}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 900px) 100vw, 352px"
        className="art thumb"
      />
    </div>
  );
}
