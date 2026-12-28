import { Copy } from "@/components/copy";
import { ArrowIcon, ExternalLink } from "@/components/external-link";
import type { Certificate } from "@/lib/content";

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <ExternalLink href={certificate.href} className="cert">
      <span className="note">{certificate.year}</span>
      <span className="cert-title">
        <Copy text={certificate.title} />
      </span>
      <span className="note cert-issuer">{certificate.issuer}</span>
      <span className="cert-link">
        View certificate <ArrowIcon />
      </span>
    </ExternalLink>
  );
}
