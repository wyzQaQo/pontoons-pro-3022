import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductsCatalogView } from "@/components/pages/products-catalog-view"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/products", "productsTitle", "productsDesc")
}

export default async function LocaleProductsPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <ProductsCatalogView locale={locale} />
}
