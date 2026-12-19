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
