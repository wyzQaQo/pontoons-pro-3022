import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllArticles } from "@/lib/articles"
import { BlogDetailView } from "@/components/pages/blog-detail-view"
import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n"
import { buildArticleMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  const articles = getAllArticles()
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    articles.map((a) => ({ locale, slug: a.slug }))
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildArticleMetadata(slug, locale)
}

export default async function LocaleBlogPostPage({ params }: PageProps) {
  const { locale, slug } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <BlogDetailView slug={slug} locale={locale} />
}
