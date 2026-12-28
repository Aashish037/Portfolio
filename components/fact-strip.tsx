import { Clock } from "@/components/clock";
import { Copy } from "@/components/copy";
import { strip } from "@/lib/content";

export function FactStrip() {
  return (
    <div className="strip" data-reveal="">
      {strip.map((fact) => (
        <div key={fact.label}>
          <div className="note">{fact.label}</div>
          <div className="strong">{fact.title}</div>
          <div>
            <Copy text={fact.text} />
          </div>
        </div>
      ))}
      <div>
        <div className="note">Based in</div>
        <div className="strong">Kolkata, India</div>
        <div className="tabular">
          <Clock /> local time
        </div>
      </div>
    </div>
  );
}
