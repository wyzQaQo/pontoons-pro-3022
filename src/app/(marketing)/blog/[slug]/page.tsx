import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import ReactMarkdown from "react-markdown"
import type { Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { Calendar, ArrowLeft, Tag } from "lucide-react"
import { getArticleBySlug, getAllArticles, type Article } from "@/lib/articles"
import { siteConfig } from "@/config/site"
import { BreadcrumbSchema } from "@/components/structured-data"

interface PageProps {
  params: Promise<{ slug: string }>
}

function resolveImage(image?: string): string {
  if (!image) return siteConfig.ogImage
  return image.startsWith("http") ? image : siteConfig.url + image
}

/* 构建期读取 content/articles/*.mdx 并静态生成。
 * CF Workers 无运行时文件系统，文章内容在构建时打包进 bundle；
 * 新文章需提交 repo 并重新构建部署后才会公网生效。 */
export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: `${siteConfig.url}/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date || undefined,
      images: [resolveImage(article.featuredImage)],
      url: `${siteConfig.url}/blog/${article.slug}`,
    },
  }
}

function ArticleSchema({ article }: { article: Article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date || undefined,
    image: resolveImage(article.featuredImage),
    url: `${siteConfig.url}/blog/${article.slug}`,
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
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

/* Markdown 渲染样式：表格、代码块、图片、内联链接、嵌套列表（remark-gfm 提供 GFM 支持） */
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
  p: ({ children }) => (
    <p className="text-white/60 leading-relaxed mb-5">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-6 mb-5 text-white/60 space-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 mb-5 text-white/60 space-y-2">{children}</ol>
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
    <blockquote className="border-l-2 border-primary pl-4 italic text-white/60 my-6">
      {children}
    </blockquote>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt || ""} className="rounded-lg max-w-full my-6 h-auto" />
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
  thead: ({ children }) => (
    <thead className="bg-surface-elevated">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2 text-left font-semibold text-white border-b border-border whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2 border-b border-border text-white/60">{children}</td>
  ),
  hr: () => <hr className="border-border my-8" />,
  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: article.title, href: `/blog/${article.slug}` },
  ]

  return (
    <div className="pt-24 pb-24">
      <BreadcrumbSchema items={breadcrumbs} />
      <ArticleSchema article={article} />

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-white/45 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium inline-flex items-center gap-1">
              <Tag size={11} /> {article.category}
            </span>
            {article.date && (
              <span className="text-xs text-white/30 flex items-center gap-1">
                <Calendar size={12} /> {article.date}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
            {article.title}
          </h1>
          {article.description && (
            <p className="text-white/45 leading-relaxed text-lg">{article.description}</p>
          )}
        </header>

        {article.featuredImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.featuredImage}
            alt={article.title}
            className="rounded-xl w-full h-auto mb-10"
          />
        )}

        <article>
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
            {article.content}
          </ReactMarkdown>
        </article>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-wrap gap-2">
          {article.keywords.map((kw) => (
            <span
              key={kw}
              className="text-xs px-2.5 py-1 rounded-full bg-surface text-white/45"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
