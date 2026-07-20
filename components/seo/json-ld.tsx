import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

/**
 * Organization + FinancialService structured data.
 * Only neutral, verifiable fields are included. Regulatory identifiers,
 * addresses, licence numbers, areaServed, and social profiles are deliberately
 * omitted — add them (TODO: confirm) once Kingstar's real details are verified.
 */
export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        // TODO: confirm — replace with a real square logo before launch.
        logo: `${SITE_URL}/og-cover.png`,
        // TODO: confirm — add address, sameAs (social profiles), and any
        // regulatory identifiers once verified.
      },
      {
        "@type": "FinancialService",
        "@id": `${SITE_URL}/#service`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        // TODO: confirm — serviceType list, areaServed, and provider
        // registration details once verified.
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe to inline here.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
