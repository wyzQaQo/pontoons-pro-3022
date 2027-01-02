import { notFound } from "next/navigation"
import Link from "next/link"
import ReactMarkdown from "react-markdown"
import type { Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { Calendar, ArrowLeft, Tag } from "lucide-react"
import { getArticleBySlug, getArticleContent, type Article } from "@/lib/articles"
import { siteConfig } from "@/config/site"
import { absoluteLocaleUrl, localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { BreadcrumbSchema } from "@/components/structured-data"
import { ExploreLinks } from "@/components/ui/explore-links"

function resolveImage(image?: string): string {
  if (!image) return siteConfig.ogImage
  return image.startsWith("http") ? image : siteConfig.url + image
}

function ArticleSchema({ article, locale }: { article: Article; locale: Locale }) {
  const url = absoluteLocaleUrl(locale, `/blog/${article.slug}`)
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date || undefined,
    image: resolveImage(article.featuredImage),
    url,
    inLanguage: locale,
    author: {
      "@type": "Organization",
      name: article.author || siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: url,
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

const mdComponents: Components = {
  h2: ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-4 text-white">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold mt-8 mb-3 text-white">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg font-semibold mt-6 mb-2 text-white">{children}</h4>
  ),
  p: ({ children }) => <p className="text-white/65 leading-relaxed mb-5">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc pl-6 mb-5 text-white/65 space-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 mb-5 text-white/65 space-y-2">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary transition-colors"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-primary pl-4 italic text-white/65 my-6">
      {children}
    </blockquote>
  ),
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt || "PontoonPro modular HDPE marine engineering illustration"}
      className="rounded-lg max-w-full my-6 h-auto"
      loading="lazy"
    />
  ),
  code: ({ className, children }) => {
    const isBlock = /language-|hljs/.test(className || "")
    if (isBlock) {
      return <code className={className}>{children}</code>
    }
    return (
      <code className="bg-surface px-1.5 py-0.5 rounded text-primary text-[0.85em] font-mono">
        {children}
      </code>
    )
  },
  pre: ({ children }) => (
    <pre className="bg-surface rounded-lg p-4 overflow-x-auto my-6 border border-border text-sm text-white/80 font-mono">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6 rounded-lg border border-border">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-elevated">{children}</thead>,
  th: ({ children }) => (
    <th className="px-4 py-2 text-left font-semibold text-white border-b border-border whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2 border-b border-border text-white/65">{children}</td>
  ),
  hr: () => <hr className="border-border my-8" />,
  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
}

/**
 * 每篇文章首段（header description 段）追加的产品内链：只影响渲染层，
 * 不改 article.description（meta description / JSON-LD 仍为原文）。
 */
const ARTICLE_LEDE_PRODUCTS: Record<string, string[]> = {
  "calculate-mooring-loads-floating-solar": [
    "floating-solar-pv-system-sp2000",
    "fpv-om-walkway-fw500",
    "mooring-cleat-anchor-kit-mc500",
  ],
  "hdpe-vs-concrete-vs-wood-floating-dock-comparison": [
    "standard-modular-pontoon-pp5050",
    "heavy-duty-industrial-pontoon-pp1000",
    "fpv-om-walkway-fw500",
  ],
  "jet-ski-drive-on-dock-installation-guide": [
    "jet-ski-drive-on-dock-jd300",
    "mooring-cleat-anchor-kit-mc500",
    "short-pin-connector-ps100",
  ],
  "marina-design-standards-developer-guide": [
    "workboat-berthing-dock-wb700",
    "fpv-om-walkway-fw500",
    "aluminum-access-gangway-ag400",
  ],
  "uv-degradation-marine-polymers-uv15-stabilization": [
    "standard-modular-pontoon-pp5050",
    "heavy-duty-industrial-pontoon-pp1000",
    "workboat-berthing-dock-wb700",
  ],
}

export function BlogDetailView({ slug, locale }: { slug: string; locale: Locale }) {
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  // 按 locale 重写正文内链路径，使同一篇 MDX 在 4 个语言版本中都指向正确的本地化页面。
  const content = getArticleContent(slug, locale) ?? article.content
  const m = getMessages(locale)
  const breadcrumbs = [
    { name: m.nav.home, href: localePath(locale, "/") },
    { name: m.footer.blog, href: localePath(locale, "/blog") },
    { name: article.title, href: localePath(locale, `/blog/${article.slug}`) },
  ]

  return (
    <div className="pt-28 pb-24">
      <BreadcrumbSchema items={breadcrumbs} />
      <ArticleSchema article={article} locale={locale} />

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <Link
          href={localePath(locale, "/blog")}
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>{m.subPages.backToBlog}</span>
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary font-medium inline-flex items-center gap-1">
              <Tag size={11} aria-hidden="true" />
              {article.category}
            </span>
            {article.date && (
              <span className="text-xs text-white/40 flex items-center gap-1">
                <Calendar size={12} aria-hidden="true" />
                {article.date}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
            {article.title}
          </h1>
          {article.description && (
            <p className="text-white/55 leading-relaxed text-lg">
              {article.description}
              {ARTICLE_LEDE_PRODUCTS[article.slug] && (
                <>
                  {" "}
                  <ExploreLinks locale={locale} slugs={ARTICLE_LEDE_PRODUCTS[article.slug]} />
                </>
              )}
            </p>
          )}
        </header>

        {article.featuredImage && (
          <img
            src={article.featuredImage}
            alt={article.title}
            className="rounded-xl w-full h-auto mb-10"
          />
        )}

        <article>
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
            {content}
          </ReactMarkdown>
        </article>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap gap-2">
          {article.keywords.map((kw) => (
            <span key={kw} className="text-xs px-2.5 py-1 rounded-full bg-surface text-white/55">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
