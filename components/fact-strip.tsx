import { Clock } from "@/components/clock";
import { Copy } from "@/components/copy";
import type { Settings } from "@/lib/schema";

export function FactStrip({ strip }: { strip: Settings["strip"] }) {
  return (
    <div className="strip" data-reveal="">
      {strip.facts.map((fact) => (
        <div key={fact.label}>
          <div className="note">{fact.label}</div>
          <div className="strong">{fact.title}</div>
          <div>
            <Copy text={fact.text} />
          </div>
        </div>
      ))}
      <div>
        <div className="note">{strip.placeLabel}</div>
        <div className="strong">{strip.place}</div>
        <div className="tabular">
          <Clock /> local time
        </div>
      </div>
    </div>
  );
}
