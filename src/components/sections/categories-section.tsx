"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { productCategories, getLocalizedCategory } from "@/config/products"
import { SectionHeading } from "@/components/ui/section-heading"
import { Anchor, Building2, Sun, Link2, ArrowRight } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const categoryIcons: Record<string, React.ReactNode> = {
  Anchor: <Anchor size={24} aria-hidden="true" />,
  Building2: <Building2 size={24} aria-hidden="true" />,
  Sun: <Sun size={24} aria-hidden="true" />,
  Link: <Link2 size={24} aria-hidden="true" />,
}

export function CategoriesSection({ locale = "en" }: { locale?: Locale }) {
  const m = getMessages(locale)
  const categories = productCategories.map((c) => getLocalizedCategory(c, locale))

  return (
    <section className="section-padding relative cv-auto">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow={m.productsPage.eyebrow}
          heading={m.productsPage.heading}
          description={m.productsPage.description}
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card-cq"
            >
              <Link href={localePath(locale, `/products/${cat.slug}`)} className="group block h-full">
                <div className="glass-card p-6 md:p-8 h-full spotlight-container flex flex-col transition-all duration-300 group-hover:border-primary/30">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 text-primary">
                    {categoryIcons[cat.icon]}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed flex-1">{cat.description}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm text-primary font-semibold">
                    <span>{m.coreSolutions.explore}</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
