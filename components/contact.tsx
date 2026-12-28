import { ExternalLink } from "@/components/external-link";
import type { Settings } from "@/lib/schema";

export function Contact({ settings }: { settings: Settings }) {
  const { contact, site } = settings;
  return (
    <section className="sheet contact" id="contact">
      <div className="wrap">
        <div className="contact-grid" data-reveal="">
          <h2>{contact.heading}</h2>
          <div className="contact-text">
            <p>{contact.text}</p>
            <a href={`mailto:${site.email}`} className="contact-email">
              <span className="ul">{site.email}</span>
            </a>
          </div>
        </div>
        <footer className="site-footer">
          <span className="footer-item">
            {site.fullName}, {new Date().getFullYear()}
          </span>
          <span className="footer-links">
            <ExternalLink href={site.linkedin} className="footer-item">
              <span className="ul">LinkedIn</span>
            </ExternalLink>
            <ExternalLink href={site.github} className="footer-item">
              <span className="ul">GitHub</span>
            </ExternalLink>
            <a href={site.resume} className="footer-item">
              <span className="ul">Resume</span>
            </a>
            <a href="#top" className="footer-item">
              <span className="ul">Back to top</span>
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
}
