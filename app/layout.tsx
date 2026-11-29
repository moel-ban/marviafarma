import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { getSettings, setting } from "@/lib/settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteUrl = setting(settings, "seo.canonical") || "http://localhost:3000";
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
    },
    robots: setting(settings, "seo.robots") || "index, follow",
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
