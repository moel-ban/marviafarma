import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { getSettings, setting } from "@/lib/settings";
import { absoluteUrl, organizationSchema, PRIMARY_DOMAIN, websiteSchema } from "@/lib/seo";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteUrl = PRIMARY_DOMAIN;
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: setting(settings, "seo.title") || "Saludonnet",
      template: "%s | Saludonnet",
    },
    description: setting(settings, "seo.description"),
    applicationName: "Saludonnet",
    icons: {
      icon: "/images/saludonnet-logo.png",
      apple: "/images/saludonnet-logo.png",
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: "Saludonnet",
      title: setting(settings, "seo.title"),
      description: setting(settings, "seo.description"),
      url: siteUrl,
      images: [{ url: absoluteUrl("/images/saludonnet-logo.png"), alt: "Saludonnet" }],
    },
    twitter: {
      card: "summary_large_image",
      title: setting(settings, "seo.title"),
      description: setting(settings, "seo.description"),
      images: [absoluteUrl("/images/saludonnet-logo.png")],
    },
    authors: [{ name: "Saludonnet" }],
    robots: setting(settings, "seo.robots") || "index, follow",
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
