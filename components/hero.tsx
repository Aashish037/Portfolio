import { Copy } from "@/components/copy";
import { CopyEmail } from "@/components/copy-email";
import { TenantDiagram } from "@/components/drawings/tenant-diagram";
import { FactStrip } from "@/components/fact-strip";
import { HeroName } from "@/components/hero-name";
import { hero } from "@/lib/content";

const afterIntro = (seconds: number) => ({
  animationDelay: `calc(var(--intro) + ${seconds}s)`,
});

export function Hero() {
  // The first word is repeated at the end so the loop has no visible jump.
  const words = [...hero.rolling, hero.rolling[0]];

  return (
    <section className="intro" aria-label="Introduction">
      <div className="wrap">
        <div className="hero">
          <div className="hero-text">
            <HeroName />
            <p
              className="in hero-role"
              aria-label={hero.leadLabel}
              style={{ animationDelay: "1.35s" }}
            >
              <span className="block" aria-hidden="true">
                {hero.lead}
              </span>
              <span className="roll-window" aria-hidden="true">
                <span className="roll block">
                  {words.map((word, i) => (
                    <span key={i} className="block">
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </p>
            <p className="in hero-intro" style={afterIntro(0.35)}>
              <Copy text={hero.intro} />
            </p>
            <div className="in hero-actions" style={afterIntro(0.45)}>
              <a className="btn solid" href="#work">
                See my work
              </a>
              <CopyEmail />
            </div>
          </div>
          <figure className="in hero-figure" style={afterIntro(0.4)}>
            <TenantDiagram />
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </div>
        <FactStrip />
      </div>
    </section>
  );
}
