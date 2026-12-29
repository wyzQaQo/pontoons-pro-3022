import type { Metadata } from "next"
import { getAllArticles } from "@/lib/articles"
import { BlogDetailView } from "@/components/pages/blog-detail-view"
import { buildArticleMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  return buildArticleMetadata(slug, "en")
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  return <BlogDetailView slug={slug} locale="en" />
}
