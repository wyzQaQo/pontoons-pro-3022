import { Fragment } from "react"
import Link from "next/link"
import { getLocalizedProduct, getProductBySlug } from "@/config/products"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export type ExploreLead = "exploreSystems" | "compareSystems" | "relatedSystems" | "popularSystems"

export const LINK_CLASS =
  "text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"

/**
 * 真实产品详情页链接清单（本地化锚文本 = 各语种产品名，含型号）。
 * 只返回站内存在的 /products/<slug> 产品详情页；未知 slug 会被丢弃。
 */
export function getProductLinks(locale: Locale, slugs: string[]) {
  const seen = new Set<string>()
  const out: { slug: string; href: string; label: string }[] = []
  for (const slug of slugs) {
    const product = getProductBySlug(slug)
    if (!product) continue
    const lp = getLocalizedProduct(product, locale)
    if (seen.has(lp.slug)) continue
    seen.add(lp.slug)
    out.push({ slug: lp.slug, href: localePath(locale, `/products/${lp.slug}`), label: lp.name })
  }
  return out
}

/**
 * 段落内联句：「Explore our floating systems: <产品A>, <产品B>。」等。
 * 句子前缀来自 messages.internalLinks，产品锚文本为本地化产品名。
 */
export function ExploreLinks({
  locale,
  slugs,
  lead = "exploreSystems",
}: {
  locale: Locale
  slugs: string[]
  lead?: ExploreLead
}) {
  const m = getMessages(locale)
  const items = getProductLinks(locale, slugs)
  if (items.length === 0) return null
  return (
    <>
      {m.internalLinks[lead]}
      {items.map((item, i) => (
        <Fragment key={item.slug}>
          <Link href={item.href} className={LINK_CLASS}>
            {item.label}
          </Link>
          {i < items.length - 1 ? ", " : "."}
        </Fragment>
      ))}
    </>
  )
}
