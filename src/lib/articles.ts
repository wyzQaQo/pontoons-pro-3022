import fs from "fs"
import path from "path"

export interface Article {
  slug: string
  title: string
  description: string
  date: string
  category: string
  author?: string
  featuredImage?: string
  keywords: string[]
  content: string
  /** 文章正文中的本地化内链映射（源绝对路径 -> 本地化路径）。仅在 getArticleContent 中使用。 */
  localizedLinks?: Record<string, string>
}

/**
 * 文章内容源：repo 内 content/articles/*.mdx。
 * 由本站 GEOFlow 内容接收器 (src/app/api/geoflow/content/route.ts) 与
 * 既有博客文章共用。CF Workers 无运行时文件系统，因此本库在**构建期**
 * 读取 content/articles/（generateStaticParams 静态生成），新文章须提交
 * repo 并重新构建部署后才会公网生效。
 */
const ARTICLES_DIR = path.join(process.cwd(), "content", "articles")

interface Parsed {
  fm: Record<string, string | string[]>
  content: string
}

function parseFrontmatter(raw: string): Parsed {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) {
    return { fm: {}, content: raw }
  }
  const fm: Record<string, string | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":")
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1).trim()
    if (value.startsWith("[") && value.endsWith("]")) {
      fm[key] = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^"|"$/g, ""))
        .filter(Boolean)
    } else {
      fm[key] = value.replace(/^"|"$/g, "")
    }
  }
  return { fm, content: match[2] }
}

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return []
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx"))
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf-8")
      const { fm, content } = parseFrontmatter(raw)
      return {
        slug: (fm.slug as string) || file.replace(/\.mdx$/, ""),
        title: (fm.title as string) || file.replace(/\.mdx$/, ""),
        description: (fm.description as string) || "",
        date: (fm.publishedAt as string) || (fm.date as string) || "",
        category: (fm.category as string) || "Article",
        author: fm.author as string | undefined,
        featuredImage: fm.featuredImage as string | undefined,
        keywords: Array.isArray(fm.keywords) ? fm.keywords : [],
        content,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug)
}

/**
 * 返回文章正文，按 locale 重写内链路径。
 *
 * 背景：content/articles/*.mdx 用绝对路径写内链（如 /products/...、/contact），
 * 而非默认语言（en）的路由前缀在根目录、其余语言在 /{locale}/。
 * 为了让同一篇 MDX 在 4 个语言版本中都指向正确的本地化页面，
 * 由本函数在运行时把正文里的站内链接改写为 localePath 的结果。
 *
 * 只重写站内相对路径（/products、/contact、/blog、/resources、/industries、/about、
 * /factory、/quality、/certificates、/terms-of-service、/privacy-policy），
 * 不动 http(s) 外链、锚点、mailto 与代码块。
 */
import { localePath, type Locale } from "@/lib/i18n"

const INTERNAL_PREFIX_RE =
  /^\/(products|contact|blog|resources|industries|about|factory|quality|certificates|terms-of-service|privacy-policy)(\/|$)/

export function getArticleContent(slug: string, locale: Locale): string | undefined {
  const article = getArticleBySlug(slug)
  if (!article) return undefined
  return article.content.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label: string, href: string) => {
      const trimmed = href.trim()
      if (!INTERNAL_PREFIX_RE.test(trimmed)) return _m
      return `[${label}](${localePath(locale, trimmed)})`
    }
  )
}
