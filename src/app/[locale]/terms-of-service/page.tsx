import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LegalView } from "@/components/pages/subpages-views"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/terms-of-service", "termsTitle", "termsDesc")
}

export default async function LocaleTermsPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <LegalView locale={locale} kind="terms" />
}
