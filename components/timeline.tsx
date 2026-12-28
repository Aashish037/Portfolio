import { Copy } from "@/components/copy";
import { Tags } from "@/components/tags";
import type { Fact, Stop } from "@/lib/schema";

type TimelineProps = {
  /** Section background, used to fill the hollow dots. */
  on: "bg" | "band";
  children: React.ReactNode;
};

export function Timeline({ on, children }: TimelineProps) {
  return (
    <div
      className="rail"
      style={{ "--on": `var(--${on})` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="facts">
      {facts.map((fact) => [
        <dt key={fact.label}>{fact.label}</dt>,
        <dd key={`${fact.label}-text`}>
          <Copy text={fact.text} />
        </dd>,
      ])}
    </dl>
  );
}

type TimelineStopProps = {
  stop: Pick<Stop, "title" | "when"> & Partial<Stop>;
  current?: boolean;
  children?: React.ReactNode;
};

export function TimelineStop({ stop, current, children }: TimelineStopProps) {
  return (
    <article className={current ? "stop now" : "stop"} data-reveal="">
      <div className="stop-head">
        <h3 className="title">{stop.title}</h3>
        <span className="muted">{stop.when}</span>
      </div>
      {stop.role && <p className="stop-role">{stop.role}</p>}
      {stop.facts && stop.facts.length > 0 && <FactList facts={stop.facts} />}
      {stop.tags && stop.tags.length > 0 && <Tags tags={stop.tags} />}
      {children}
    </article>
  );
}
