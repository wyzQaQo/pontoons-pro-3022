import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

export const SUPPORTED_LOCALES = ["en", "es", "fr", "de"] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "en"
export const NON_DEFAULT_LOCALES = ["es", "fr", "de"] as const
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number]

export const LOCALE_LABELS: Record<Locale, { short: string; native: string; ogLocale: string }> = {
  en: { short: "EN", native: "English", ogLocale: "en_US" },
  es: { short: "ES", native: "Español", ogLocale: "es_ES" },
  fr: { short: "FR", native: "Français", ogLocale: "fr_FR" },
  de: { short: "DE", native: "Deutsch", ogLocale: "de_DE" },
}

export function isSupportedLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value)
}

/**
 * Normalize a route path (always starts with '/', no trailing slash except root).
 */
export function normalizePath(path: string): string {
  if (!path || path === "/") return "/"
  const withLeading = path.startsWith("/") ? path : `/${path}`
  return withLeading.length > 1 && withLeading.endsWith("/")
    ? withLeading.slice(0, -1)
    : withLeading
}

/**
 * Strip leading locale prefix (/es, /fr, /de) to obtain the canonical route path.
 */
export function stripLocalePrefix(pathname: string): { locale: Locale; path: string } {
  const norm = normalizePath(pathname)
  for (const loc of NON_DEFAULT_LOCALES) {
    if (norm === `/${loc}`) return { locale: loc, path: "/" }
    if (norm.startsWith(`/${loc}/`)) {
      return { locale: loc, path: norm.slice(loc.length + 1) }
    }
  }
  return { locale: "en", path: norm }
}

/**
 * Build an internal localized href while keeping English URLs at the root without prefix.
 */
export function localePath(locale: Locale, path: string): string {
  const norm = normalizePath(path)
  if (locale === "en") return norm
  return norm === "/" ? `/${locale}` : `/${locale}${norm}`
}

/**
 * Build an absolute HTTPS URL for a given locale and route path.
 */
export function absoluteLocaleUrl(locale: Locale, path: string): string {
  const rel = localePath(locale, path)
  return rel === "/" ? siteConfig.url : `${siteConfig.url}${rel}`
}

/**
 * Build Next.js Metadata alternates with self-referencing canonical and bidirectional
 * hreflang links (en, es, fr, de, x-default -> en) using absolute HTTPS URLs.
 */
export function buildAlternates(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {
    en: absoluteLocaleUrl("en", path),
    es: absoluteLocaleUrl("es", path),
    fr: absoluteLocaleUrl("fr", path),
    de: absoluteLocaleUrl("de", path),
    "x-default": absoluteLocaleUrl("en", path),
  }

  return {
    canonical: absoluteLocaleUrl(locale, path),
    languages,
  }
}

/**
 * Build complete localized page metadata with OG/Twitter and bidirectional hreflang.
 */
export function buildPageMetadata(opts: {
  locale: Locale
  path: string
  title: string
  description: string
  keywords?: string[]
  image?: string
  type?: "website" | "article"
  publishedTime?: string
}): Metadata {
  const { locale, path, title, description, keywords, image, type = "website", publishedTime } = opts
  const url = absoluteLocaleUrl(locale, path)
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image}`
    : siteConfig.ogImage

  return {
    title,
    description,
    keywords,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type,
      locale: LOCALE_LABELS[locale].ogLocale,
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}
