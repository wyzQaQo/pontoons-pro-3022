"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { SectionHeading } from "@/components/ui/section-heading"
import { ArrowRight } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function IndustriesSection({ locale = "en" }: { locale?: Locale }) {
  const ind = getMessages(locale).industries

  return (
    <section className="section-padding cv-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading eyebrow={ind.eyebrow} heading={ind.heading} description={ind.description} />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {ind.items.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card-cq"
            >
              <Link href={localePath(locale, "/industries")} className="group block h-full">
                <div className="glass-card overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden bg-surface">
                    <img
                      src={industry.image}
                      alt={industry.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1">
                      {industry.description}
                    </p>
                    <span className="text-xs text-primary font-semibold inline-flex items-center gap-1">
                      {ind.learnMore}
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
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
