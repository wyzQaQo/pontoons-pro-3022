import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ContactView } from "@/components/pages/contact-view"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/contact", "contactTitle", "contactDesc")
}

export default async function LocaleContactPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <ContactView locale={locale} />
}
