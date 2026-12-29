import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ResourcesView } from "@/components/pages/subpages-views"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/resources", "resourcesTitle", "resourcesDesc")
}

export default async function LocaleResourcesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <ResourcesView locale={locale} />
}
