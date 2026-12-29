import type { Metadata } from "next"
import { siteConfig } from "@/config/site"
import { SiteShell } from "@/components/layout/site-shell"
import { buildAlternates } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const m = getMessages("en").meta

export const metadata: Metadata = {
  verification: { google: "PVJLUPGGrKxO5iGJBpBelbr4ySzNsMUgWXxKgbwL-mA" },
  title: {
    default: m.homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: m.homeDesc,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: m.homeTitle,
    description: m.homeDesc,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: m.homeTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: m.homeTitle,
    description: m.homeDesc,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: buildAlternates("en", "/"),
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>
}
