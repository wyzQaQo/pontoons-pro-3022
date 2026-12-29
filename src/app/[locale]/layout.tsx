import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { siteConfig } from "@/config/site"
import { SiteShell } from "@/components/layout/site-shell"
import {
  NON_DEFAULT_LOCALES,
  LOCALE_LABELS,
  isNonDefaultLocale,
  buildAlternates,
  absoluteLocaleUrl,
} from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export const dynamicParams = false

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }))
}

interface LayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  const m = getMessages(locale).meta

  return {
    verification: { google: "PVJLUPGGrKxO5iGJBpBelbr4ySzNsMUgWXxKgbwL-mA" },
    title: {
      default: m.homeTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: m.homeDesc,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      type: "website",
      locale: LOCALE_LABELS[locale].ogLocale,
      url: absoluteLocaleUrl(locale, "/"),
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
    alternates: buildAlternates(locale, "/"),
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <SiteShell locale={locale}>{children}</SiteShell>
}
