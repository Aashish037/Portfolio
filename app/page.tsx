import { CertificateCard } from "@/components/certificate-card";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Preloader } from "@/components/preloader";
import { ProjectRow } from "@/components/project-row";
import { RevealObserver } from "@/components/reveal-observer";
import { Section } from "@/components/section";
import { SkillRow } from "@/components/skill-row";
import { Timeline, TimelineStop } from "@/components/timeline";
import {
  certificates,
  certificatesWhen,
  degree,
  experience,
  projects,
  skills,
} from "@/lib/content";

export default function Home() {
  return (
    <div className="pf" id="top">
      <Preloader />
      <Header />
      <main>
        <Hero />

        <Section
          id="experience"
          title="Experience"
          intro="Backend on a live SaaS product now, mobile before it."
          band
        >
          <Timeline on="band">
            {experience.map((stop, i) => (
              <TimelineStop key={stop.title} stop={stop} current={i === 0} />
            ))}
          </Timeline>
        </Section>

        <Section
          id="work"
          title="Selected work"
          intro="Three projects I built across web, mobile and machine learning."
        >
          <div>
            {projects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </div>
        </Section>

        <Section
          id="skills"
          title="Skills"
          intro="What I use, and where I have used it."
          band
        >
          <div>
            {skills.map((skill) => (
              <SkillRow key={skill.title} skill={skill} />
            ))}
          </div>
        </Section>

        <Section
          id="education"
          title="Education and certificates"
          intro="My degree, and three courses with certificates you can open."
        >
          <Timeline on="bg">
            <TimelineStop stop={degree} current />
            <TimelineStop
              stop={{ title: "Certificates", when: certificatesWhen }}
            >
              <div className="certs">
                {certificates.map((certificate) => (
                  <CertificateCard
                    key={certificate.href}
                    certificate={certificate}
                  />
                ))}
              </div>
            </TimelineStop>
          </Timeline>
        </Section>
      </main>
      <Contact />
      <RevealObserver />
    </div>
  );
}
