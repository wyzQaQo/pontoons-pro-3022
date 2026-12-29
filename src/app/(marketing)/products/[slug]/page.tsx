import type { Metadata } from "next"
import { ProductOrCategoryView } from "@/components/pages/product-or-category-view"
import {
  buildProductOrCategoryMetadata,
  getStaticProductAndCategorySlugs,
} from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getStaticProductAndCategorySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  return buildProductOrCategoryMetadata(slug, "en")
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  return <ProductOrCategoryView slug={slug} locale="en" />
}
