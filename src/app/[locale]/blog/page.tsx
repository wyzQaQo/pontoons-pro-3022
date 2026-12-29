import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogListView } from "@/components/pages/blog-list-view"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/blog", "blogTitle", "blogDesc")
}

export default async function LocaleBlogPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return <BlogListView locale={locale} />
}
