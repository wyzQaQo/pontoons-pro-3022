import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { HomeView } from "@/components/pages/home-view"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/", "homeTitle", "homeDesc")
}

export default async function LocaleHomePage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <HomeView locale={locale} />
}
