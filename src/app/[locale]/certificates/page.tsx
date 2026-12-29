import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CertificatesView } from "@/components/pages/subpages-views"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/certificates", "certificatesTitle", "certificatesDesc")
}

export default async function LocaleCertificatesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <CertificatesView locale={locale} />
}
