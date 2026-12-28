import { Copy } from "@/components/copy";
import { CopyEmail } from "@/components/copy-email";
import { PipelineDiagram } from "@/components/drawings/pipeline-diagram";
import { TenantDiagram } from "@/components/drawings/tenant-diagram";
import { FactStrip } from "@/components/fact-strip";
import { HeroName } from "@/components/hero-name";
import { RollingWords } from "@/components/rolling-words";
import type { Settings } from "@/lib/schema";

const afterIntro = (seconds: number) => ({
  animationDelay: `calc(var(--intro) + ${seconds}s)`,
});

/** "a, b, c and d" */
const sentence = (words: string[]) =>
  words.length > 1
    ? `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`
    : words[0];

export function Hero({ settings }: { settings: Settings }) {
  const { hero, site, strip } = settings;

  return (
    <section className="intro" aria-label="Introduction">
      <div className="wrap">
        <div className="hero">
          <div className="hero-text">
            <HeroName name={site.name} />
            <p className="in hero-role" style={{ animationDelay: "1.35s" }}>
              <span className="sr-only">
                {hero.lead} {sentence(hero.rolling)}.
              </span>
              <span className="block" aria-hidden="true">
                {hero.lead}
              </span>
              <span className="roll-window" aria-hidden="true">
                <RollingWords words={hero.rolling} />
              </span>
            </p>
            <p className="in hero-intro" style={afterIntro(0.35)}>
              <Copy text={hero.intro} />
            </p>
            <div className="in hero-actions" style={afterIntro(0.45)}>
              <a className="btn solid" href="#work">
                See my work
              </a>
              <CopyEmail email={site.email} />
            </div>
          </div>
          <figure className="in hero-figure" style={afterIntro(0.4)}>
            {hero.diagram === "pipeline" ? (
              <PipelineDiagram />
            ) : (
              <TenantDiagram />
            )}
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </div>
        <FactStrip strip={strip} />
      </div>
    </section>
  );
}
