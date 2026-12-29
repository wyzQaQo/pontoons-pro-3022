import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductOrCategoryView } from "@/components/pages/product-or-category-view"
import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n"
import {
  buildProductOrCategoryMetadata,
  getStaticProductAndCategorySlugs,
} from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  const slugs = getStaticProductAndCategorySlugs()
  return NON_DEFAULT_LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildProductOrCategoryMetadata(slug, locale)
}

export default async function LocaleProductDetailPage({ params }: PageProps) {
  const { locale, slug } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <ProductOrCategoryView slug={slug} locale={locale} />
}
