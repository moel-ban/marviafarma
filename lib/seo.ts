export const PRIMARY_DOMAIN = "https://www.saludonnet24.es";

export function absoluteUrl(path = "/") {
  return new URL(path, PRIMARY_DOMAIN).toString();
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${PRIMARY_DOMAIN}/#organization`,
  name: "Saludonnet",
  url: PRIMARY_DOMAIN,
  logo: absoluteUrl("/images/saludonnet-logo.png"),
  email: "saludonnet@saludonnet24.es",
  areaServed: "ES",
  contactPoint: {
    "@type": "ContactPoint",
    email: "saludonnet@saludonnet24.es",
    contactType: "customer service",
    availableLanguage: ["es"],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${PRIMARY_DOMAIN}/#website`,
  name: "Saludonnet",
  url: PRIMARY_DOMAIN,
  publisher: { "@id": `${PRIMARY_DOMAIN}/#organization` },
  inLanguage: "es-ES",
  potentialAction: {
    "@type": "SearchAction",
    target: `${PRIMARY_DOMAIN}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};
