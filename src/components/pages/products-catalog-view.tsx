"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import {
  productCategories,
  products,
  getLocalizedCategory,
  getLocalizedProduct,
} from "@/config/products"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { Search, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function ProductsCatalogView({ locale }: { locale: Locale }) {
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const m = getMessages(locale).productsPage
  const il = getMessages(locale).internalLinks

  const localizedCategories = useMemo(
    () => productCategories.map((c) => getLocalizedCategory(c, locale)),
    [locale]
  )

  const localizedProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => a.order - b.order)
        .map((p) => getLocalizedProduct(p, locale)),
    [locale]
  )

  const filteredProducts = localizedProducts.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.categoryId === activeCategory
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.seoKeywords.some((kw) => kw.toLowerCase().includes(q))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {m.eyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{m.heading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {m.description}
            {" "}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              {il.exploreSystems}
            </Link>
            {localizedProducts.slice(0, 4).map((product) => (
              <Link key={product.id} href={localePath(locale, `/products/${product.slug}`)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
                {product.name}
              </Link>
            ))}
            .
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" aria-hidden="true" />
            <input
              type="search"
              placeholder={m.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-primary/45 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            <CategoryPill active={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
              {m.allCategories}
            </CategoryPill>
            {localizedCategories.map((cat) => (
              <CategoryPill
                key={cat.id}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </CategoryPill>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/50 text-lg">{m.noMatches}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                setActiveCategory("all")
              }}
              className="btn-outline mt-4 cursor-pointer"
            >
              {m.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, i) => {
              const cat = localizedCategories.find((c) => c.id === product.categoryId)
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="card-cq"
                >
                  <Link href={localePath(locale, `/products/${product.slug}`)} className="group block h-full">
                    <div className="glass-card h-full flex flex-col p-5 spotlight-container">
                      <div className="aspect-[4/3] rounded-xl bg-surface overflow-hidden mb-5">
                        <img
                          src={product.images[0]}
                          alt={product.imageAlts[0] || product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2.5">
                          {cat && <Badge variant="primary">{cat.name}</Badge>}
                          {product.blueOcean && <Badge variant="accent">{m.blueOceanBadge}</Badge>}
                        </div>
                        <h2 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">
                          {product.name}
                        </h2>
                        <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
                          {product.shortDescription}
                        </p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {product.specifications.slice(0, 2).map((spec) => (
                            <span
                              key={spec.label}
                              className="text-[11px] text-white/50 px-2 py-0.5 rounded-full bg-white/5"
                            >
                              {spec.value}
                            </span>
                          ))}
                        </div>
                        <ArrowRight
                          size={16}
                          className="text-primary shrink-0 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function CategoryPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
        active
          ? "bg-primary/20 text-primary border border-primary/40"
          : "glass text-white/60 hover:text-white hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  )
}
