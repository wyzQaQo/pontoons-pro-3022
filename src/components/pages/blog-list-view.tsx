import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { getAllArticles } from "@/lib/articles"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function BlogListView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const m = getMessages(locale)
  const articles = getAllArticles()

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.blogEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.blogHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.blogDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              FPV O&M Modular Floating Walkway FW-500
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/workboat-berthing-dock-wb700")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Commercial Workboat Floating Dock WB-700
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {articles.map((post) => (
            <article key={post.slug} className="card-cq">
              <Link
                href={localePath(locale, `/blog/${post.slug}`)}
                className="glass-card p-6 h-full flex flex-col group spotlight-container"
              >
                {post.featuredImage && (
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-surface mb-4">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary font-medium">
                    {post.category}
                  </span>
                  {post.date && (
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Calendar size={12} aria-hidden="true" />
                      {post.date}
                    </span>
                  )}
                </div>
                <h2 className="font-bold text-base mb-2.5 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-white/50 leading-relaxed flex-1">{post.description}</p>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-sm font-semibold text-primary">
                  <span>{s.readArticle}</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
