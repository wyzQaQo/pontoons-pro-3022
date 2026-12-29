import { products, productCategories } from "@/config/products"
import { getAllArticles } from "@/lib/articles"
import { SUPPORTED_LOCALES, absoluteLocaleUrl, type Locale } from "@/lib/i18n"
import type { MetadataRoute } from "next"

function buildHreflangMap(path: string): Record<string, string> {
  return {
    en: absoluteLocaleUrl("en", path),
    es: absoluteLocaleUrl("es", path),
    fr: absoluteLocaleUrl("fr", path),
    de: absoluteLocaleUrl("de", path),
    "x-default": absoluteLocaleUrl("en", path),
  }
}

function expandLocalizedEntries(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  lastModified: Date = new Date()
): MetadataRoute.Sitemap {
  const languages = buildHreflangMap(path)
  return SUPPORTED_LOCALES.map((locale: Locale) => ({
    url: absoluteLocaleUrl(locale, path),
    lastModified,
    changeFrequency,
    priority: locale === "en" ? priority : Number(Math.max(0.3, priority - 0.05).toFixed(2)),
    alternates: { languages },
  }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticDefs: {
    path: string
    freq: MetadataRoute.Sitemap[number]["changeFrequency"]
    priority: number
  }[] = [
    { path: "/", freq: "weekly", priority: 1.0 },
    { path: "/products", freq: "weekly", priority: 0.9 },
    { path: "/industries", freq: "monthly", priority: 0.8 },
    { path: "/about", freq: "monthly", priority: 0.7 },
    { path: "/factory", freq: "monthly", priority: 0.6 },
    { path: "/quality", freq: "monthly", priority: 0.6 },
    { path: "/certificates", freq: "monthly", priority: 0.6 },
    { path: "/resources", freq: "weekly", priority: 0.8 },
    { path: "/resources/calculator", freq: "monthly", priority: 0.85 },
    { path: "/contact", freq: "monthly", priority: 0.85 },
    { path: "/blog", freq: "weekly", priority: 0.75 },
    { path: "/privacy-policy", freq: "yearly", priority: 0.3 },
    { path: "/terms-of-service", freq: "yearly", priority: 0.3 },
  ]

  const staticEntries = staticDefs.flatMap((d) =>
    expandLocalizedEntries(d.path, d.freq, d.priority)
  )

  const categoryEntries = productCategories.flatMap((cat) =>
    expandLocalizedEntries(`/products/${cat.slug}`, "weekly", 0.85)
  )

  const productEntries = products.flatMap((product) =>
    expandLocalizedEntries(
      `/products/${product.slug}`,
      "monthly",
      product.blueOcean ? 0.9 : 0.75
    )
  )

  const articleEntries = getAllArticles().flatMap((article) =>
    expandLocalizedEntries(
      `/blog/${article.slug}`,
      "monthly",
      0.7,
      article.date ? new Date(article.date) : new Date()
    )
  )

  return [...staticEntries, ...categoryEntries, ...productEntries, ...articleEntries]
}
