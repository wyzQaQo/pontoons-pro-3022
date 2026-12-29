import type { Metadata } from "next"
import {
  getCategoryBySlug,
  getLocalizedCategory,
  getLocalizedProduct,
  getProductBySlug,
  productCategories,
  products,
} from "@/config/products"
import { getArticleBySlug } from "@/lib/articles"
import { buildPageMetadata, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function getStaticProductAndCategorySlugs(): string[] {
  return [
    ...productCategories.map((c) => c.slug),
    ...products.map((p) => p.slug),
  ]
}

export function buildProductOrCategoryMetadata(slug: string, locale: Locale): Metadata {
  const rawCat = getCategoryBySlug(slug)
  if (rawCat) {
    const cat = getLocalizedCategory(rawCat, locale)
    return buildPageMetadata({
      locale,
      path: `/products/${cat.slug}`,
      title: cat.name,
      description: cat.description,
      image: cat.image,
    })
  }

  const rawProd = getProductBySlug(slug)
  if (!rawProd) return {}
  const prod = getLocalizedProduct(rawProd, locale)
  const rawParentCat = productCategories.find((c) => c.id === prod.categoryId)
  const catName = rawParentCat ? getLocalizedCategory(rawParentCat, locale).name : ""

  return {
    ...buildPageMetadata({
      locale,
      path: `/products/${prod.slug}`,
      title: prod.name,
      description: prod.shortDescription,
      keywords: prod.seoKeywords,
      image: prod.images[0],
    }),
    other: {
      "product:category": catName,
    },
  }
}

export function buildArticleMetadata(slug: string, locale: Locale): Metadata {
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return buildPageMetadata({
    locale,
    path: `/blog/${article.slug}`,
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    image: article.featuredImage,
    type: "article",
    publishedTime: article.date || undefined,
  })
}

export function buildSectionMetadata(
  locale: Locale,
  path: string,
  titleKey: keyof ReturnType<typeof getMessages>["meta"],
  descKey: keyof ReturnType<typeof getMessages>["meta"]
): Metadata {
  const meta = getMessages(locale).meta
  return buildPageMetadata({
    locale,
    path,
    title: meta[titleKey],
    description: meta[descKey],
  })
}
