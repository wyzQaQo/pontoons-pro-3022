"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Sun, Ship, Box, Cpu, ArrowRight } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const cardIcons = [
  <Sun key="sun" size={22} aria-hidden="true" />,
  <Ship key="ship" size={22} aria-hidden="true" />,
  <Box key="box" size={22} aria-hidden="true" />,
  <Cpu key="cpu" size={22} aria-hidden="true" />,
]

const cardStyles = [
  "border-primary/30 hover:border-primary/60",
  "border-accent/30 hover:border-accent/60",
  "border-white/15 hover:border-primary/50",
  "border-secondary/35 hover:border-primary/60",
]

export function CoreSolutionsSection({ locale = "en" }: { locale?: Locale }) {
  const cs = getMessages(locale).coreSolutions

  return (
    <section className="relative -mt-12 pb-16 md:pb-24 z-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="block text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3"
          >
            {cs.eyebrow}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-2xl md:text-4xl font-bold tracking-tight"
          >
            {cs.heading}
          </motion.h2>
          <p className="mt-3 text-sm md:text-base text-white/50 max-w-2xl mx-auto">
            {cs.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cs.cards.map((sol, i) => (
            <motion.div
              key={sol.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card-cq"
            >
              <Link
                href={localePath(locale, sol.href)}
                className={`group block h-full glass-card overflow-hidden relative border ${cardStyles[i % cardStyles.length]} transition-all duration-300 hover:-translate-y-1.5`}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                  <img
                    src={sol.image}
                    alt={sol.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="glass-strong px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {sol.keyword}
                    </span>
                  </div>
                </div>

                <div className="relative p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {cardIcons[i % cardIcons.length]}
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg leading-tight group-hover:text-primary transition-colors">
                        {sol.title}
                      </h3>
                      <p className="text-xs text-white/45 mt-0.5">{sol.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-sm text-white/55 leading-relaxed mb-5">
                    {sol.description}
                  </p>

                  <div className="card-cq-stats grid grid-cols-3 gap-2 mb-5">
                    {sol.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="px-2.5 py-2 rounded-lg bg-white/5 text-center"
                      >
                        <span className="block text-xs font-bold text-white">{stat.value}</span>
                        <span className="block text-[11px] text-white/40 mt-0.5">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <span>{cs.explore}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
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
