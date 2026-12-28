import { CertificateCard } from "@/components/certificate-card";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PauseOffscreen } from "@/components/pause-offscreen";
import { Preloader } from "@/components/preloader";
import { ProjectRow } from "@/components/project-row";
import { RevealObserver } from "@/components/reveal-observer";
import { Section } from "@/components/section";
import { SkillRow } from "@/components/skill-row";
import { Timeline, TimelineStop } from "@/components/timeline";
import { getContent } from "@/lib/content";
import { navLinks } from "@/lib/nav";

export default async function Home() {
  const { settings, items } = await getContent();
  const { site, headings } = settings;
  const links = navLinks(items);
  const shows = (id: string) => links.some((link) => link.id === id);

  return (
    <div className="pf" id="top">
      <Preloader name={site.name} />
      <Header name={site.name} resume={site.resume} links={links} />
      <main>
        <Hero settings={settings} />

        {shows("experience") && (
          <Section
            id="experience"
            title={headings.experienceTitle}
            intro={headings.experienceIntro}
            band
          >
            <Timeline on="band">
              {items.experience.map((stop, i) => (
                <TimelineStop key={i} stop={stop} current={i === 0} />
              ))}
            </Timeline>
          </Section>
        )}

        {shows("work") && (
          <Section
            id="work"
            title={headings.workTitle}
            intro={headings.workIntro}
          >
            <div>
              {items.projects.map((project, i) => (
                <ProjectRow key={i} project={project} />
              ))}
            </div>
          </Section>
        )}

        {shows("skills") && (
          <Section
            id="skills"
            title={headings.skillsTitle}
            intro={headings.skillsIntro}
            band
          >
            <div>
              {items.skills.map((skill, i) => (
                <SkillRow key={i} skill={skill} />
              ))}
            </div>
          </Section>
        )}

        {shows("education") && (
          <Section
            id="education"
            title={headings.educationTitle}
            intro={headings.educationIntro}
          >
            <Timeline on="bg">
              {items.education.map((stop, i) => (
                <TimelineStop key={i} stop={stop} current={i === 0} />
              ))}
              {items.certificates.length > 0 && (
                <TimelineStop
                  stop={{
                    title: headings.certificatesTitle,
                    when: headings.certificatesWhen,
                  }}
                >
                  <div className="certs">
                    {items.certificates.map((certificate, i) => (
                      <CertificateCard key={i} certificate={certificate} />
                    ))}
                  </div>
                </TimelineStop>
              )}
            </Timeline>
          </Section>
        )}
      </main>
      <Contact settings={settings} />
      <RevealObserver />
      <PauseOffscreen />
    </div>
  );
}
