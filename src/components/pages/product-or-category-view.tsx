import { notFound } from "next/navigation"
import Link from "next/link"
import {
  getCategoryBySlug,
  getLocalizedCategory,
  getLocalizedProduct,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
  getSiblingProducts,
  getProductById,
  productCategories,
} from "@/config/products"
import { siteConfig } from "@/config/site"
import { absoluteLocaleUrl, localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { Badge } from "@/components/ui/badge"
import { ProductSchema, FAQSchema, BreadcrumbSchema } from "@/components/structured-data"
import { InternalLinkingSection } from "@/components/interactive/internal-linking"
import { ArrowLeft, ArrowRight, FileText, Check, ChevronRight, Anchor, Compass } from "lucide-react"

export function ProductOrCategoryView({ slug, locale }: { slug: string; locale: Locale }) {
  const m = getMessages(locale)
  const pp = m.productsPage

  // 1. Check if slug matches a category page (fixes previous 404 on /products/floating-docks etc.)
  const rawCategory = getCategoryBySlug(slug)
  if (rawCategory) {
    const category = getLocalizedCategory(rawCategory, locale)
    const catProducts = getProductsByCategory(category.id).map((p) => getLocalizedProduct(p, locale))
    const breadcrumbs = [
      { name: m.nav.home, href: localePath(locale, "/") },
      { name: m.nav.solutions, href: localePath(locale, "/products") },
      { name: category.name, href: localePath(locale, `/products/${category.slug}`) },
    ]

    return (
      <div className="pt-28 pb-24">
        <BreadcrumbSchema items={breadcrumbs} />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="mb-8">
            <Link
              href={localePath(locale, "/products")}
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {pp.backToProducts}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
            <div>
              <Badge variant="primary" className="mb-4">
                {catProducts.length} {pp.categoryCountSuffix}
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{category.name}</h1>
              <p className="text-white/60 leading-relaxed mb-8">{category.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link href={localePath(locale, "/contact")} className="btn-primary !px-8">
                  {pp.requestQuote}
                </Link>
                <Link href={localePath(locale, "/resources/calculator")} className="btn-outline !px-8">
                  {pp.tryCalculator}
                </Link>
              </div>
            </div>
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-surface border border-white/10">
              <img
                src={category.image}
                alt={category.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <p className="text-white/55 leading-relaxed max-w-5xl mx-auto mb-10 text-center">
            {m.internalLinks.compareSystems}
            {catProducts.map((product) => (
              <Link key={product.id} href={localePath(locale, `/products/${product.slug}`)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                {product.name}
              </Link>
            ))}
            .
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {catProducts.map((product) => (
              <div key={product.id} className="card-cq">
                <Link
                  href={localePath(locale, `/products/${product.slug}`)}
                  className="group block h-full glass-card p-5 spotlight-container"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface mb-4">
                    <img
                      src={product.images[0]}
                      alt={product.imageAlts[0] || product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  {product.blueOcean && (
                    <Badge variant="accent" className="mb-2">
                      {pp.blueOceanBadge}
                    </Badge>
                  )}
                  <h2 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-3">
                    {product.shortDescription}
                  </p>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-primary font-semibold">
                    <span>{m.coreSolutions.explore}</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <InternalLinkingSection excludeSlug={`/products/${category.slug}`} locale={locale} />
        </div>
      </div>
    )
  }

  // 2. Otherwise render individual Product Detail page
  const rawProduct = getProductBySlug(slug)
  if (!rawProduct) notFound()

  const product = getLocalizedProduct(rawProduct, locale)
  const rawCat = productCategories.find((c) => c.id === product.categoryId)
  const category = rawCat ? getLocalizedCategory(rawCat, locale) : undefined
  const related = getRelatedProducts(product.id).map((rp) => getLocalizedProduct(rp, locale))
  const siblings = getSiblingProducts(product.id).map((sp) => getLocalizedProduct(sp, locale))

  const breadcrumbs = [
    { name: m.nav.home, href: localePath(locale, "/") },
    { name: m.nav.solutions, href: localePath(locale, "/products") },
  ]
  if (category) {
    breadcrumbs.push({
      name: category.name,
      href: localePath(locale, `/products/${category.slug}`),
    })
  }
  breadcrumbs.push({
    name: product.name,
    href: localePath(locale, `/products/${product.slug}`),
  })

  return (
    <div className="pt-28 pb-24">
      <ProductSchema
        name={product.name}
        description={product.shortDescription}
        image={`${siteConfig.url}${product.images[0]}`}
        category={category?.name || "Modular HDPE Floating Systems"}
        url={absoluteLocaleUrl(locale, `/products/${product.slug}`)}
      />
      {product.faqs.length > 0 && <FAQSchema faqs={product.faqs} />}
      <BreadcrumbSchema items={breadcrumbs} />

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="mb-8">
          <Link
            href={localePath(locale, "/products")}
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            {pp.backToProducts}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl bg-surface overflow-hidden border border-white/10">
              <img
                src={product.images[0]}
                alt={product.imageAlts[0] || product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.images.slice(1).map((img, i) => (
                  <div
                    key={img}
                    className="aspect-[4/3] rounded-xl bg-surface overflow-hidden border border-white/10"
                  >
                    <img
                      src={img}
                      alt={product.imageAlts[i + 1] || `${product.name} view ${i + 2}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {category && (
                <Link href={localePath(locale, `/products/${category.slug}`)}>
                  <Badge variant="primary">{category.name}</Badge>
                </Link>
              )}
              {product.blueOcean && <Badge variant="accent">{pp.blueOceanBadge}</Badge>}
            </div>

            <h1 className="text-2xl md:text-4xl font-bold tracking-tight mb-4">{product.name}</h1>
            <p className="text-white/60 leading-relaxed mb-8">
          {product.description}
          {" "}
          {category && (
            <Link href={localePath(locale, `/products/${category.slug}`)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              {m.internalLinks.seeAll}
            </Link>
          )}
          {siblings.length > 0 && (
            <>
              {siblings.map((sp) => (
                <Link key={sp.id} href={localePath(locale, `/products/${sp.slug}`)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                  {sp.name}
                </Link>
              ))}
              .
            </>
          )}
        </p>

            <div className="space-y-3 mb-8">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <Check size={16} className="text-success mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-sm text-white/70">{feature}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-white/55 leading-relaxed mb-8">
              Every {product.name} is blow-molded on our own HMWHDPE line — follow the{" "}
              <Link href={localePath(locale, "/factory")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                blow-molding production workflow
              </Link>
              , review the{" "}
              <Link href={localePath(locale, "/quality")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                batch-level testing and material verification
              </Link>
              , and check the{" "}
              <Link href={localePath(locale, "/certificates")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                ISO 9001, ASTM G154 and ASTM B117 certificates
              </Link>
              . Load tables, sizing guides and the buoyancy calculator are in our{" "}
              <Link href={localePath(locale, "/resources")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                marine project technical resources
              </Link>
              , and you can read{" "}
              <Link href={localePath(locale, "/about")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                about our floating dock company
              </Link>
              {" "}
              {related.length > 0 && (
                <>
                  {" "}
                  {m.internalLinks.relatedSystems}
                  {related.map((rp) => (
                    <Link key={rp.id} href={localePath(locale, `/products/${rp.slug}`)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                      {rp.name}
                    </Link>
                  ))}
                  .
                </>
              )}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                href={`${localePath(locale, "/contact")}?product=${encodeURIComponent(product.name)}`}
                className="btn-primary !px-8"
              >
                {pp.requestQuote}
              </Link>
              <Link href={localePath(locale, "/resources/calculator")} className="btn-outline !px-8">
                {pp.tryCalculator}
              </Link>
            </div>

            <div className="glass-card p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-3">
                {pp.datasheetHeading}
              </h2>
              <Link
                href={`${localePath(locale, "/contact")}?datasheet=${encodeURIComponent(product.slug)}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary hover:bg-white/10 transition-colors"
              >
                <FileText size={14} aria-hidden="true" />
                <span>{pp.requestDatasheet}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 cv-auto">
          <div>
            <h2 className="text-xl font-bold mb-6">{pp.specsHeading}</h2>
            <div className="glass-card divide-y divide-white/5">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="flex justify-between items-center gap-4 px-6 py-4">
                  <span className="text-sm text-white/45">{spec.label}</span>
                  <span className="text-sm font-medium text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold mb-6">{pp.applicationsHeading}</h2>
              <div className="glass-card p-6 grid grid-cols-1 gap-3">
                {product.applications.map((app) => (
                  <div key={app} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <Anchor size={16} className="text-primary shrink-0" aria-hidden="true" />
                    <span className="text-sm text-white/80">{app}</span>
                  </div>
                ))}
              </div>
            </div>

            {product.selectionGuide.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4">{pp.selectionGuideHeading}</h2>
                <div className="glass-card p-6 space-y-3">
                  {product.selectionGuide.map((tip) => (
                    <div key={tip} className="flex items-start gap-3">
                      <Compass size={16} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                      <p className="text-sm text-white/65 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {product.faqs.length > 0 && (
          <div className="mb-16 cv-auto">
            <h2 className="text-xl font-bold mb-6">{pp.faqHeading}</h2>
            <div className="glass-card divide-y divide-white/5">
              {product.faqs.map((faq) => (
                <details key={faq.question} className="mwg-details group p-6 cursor-pointer">
                  <summary className="font-semibold text-sm md:text-base flex items-center justify-between gap-4 list-none">
                    <span>{faq.question}</span>
                    <ChevronRight
                      size={16}
                      className="transition-transform group-open:rotate-90 text-white/40 shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 text-sm text-white/60 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        <InternalLinkingSection excludeSlug={`/products/${product.slug}`} locale={locale} />

        {related.length > 0 && (
          <div className="cv-auto">
            <h2 className="text-xl font-bold mb-6">{pp.relatedHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rp) => (
                <Link
                  key={rp.id}
                  href={localePath(locale, `/products/${rp.slug}`)}
                  className="glass-card p-5 group hover:border-primary/30 transition-colors"
                >
                  <h3 className="font-semibold text-sm mb-1.5 group-hover:text-primary transition-colors">
                    {rp.name}
                  </h3>
                  <p className="text-xs text-white/50 line-clamp-2">{rp.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
