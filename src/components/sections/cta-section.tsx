"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, MessageCircle } from "lucide-react"
import { siteConfig } from "@/config/site"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function CTASection({ locale = "en" }: { locale?: Locale }) {
  const c = getMessages(locale).cta

  return (
    <section className="section-padding relative overflow-hidden cv-auto">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]">
            {c.heading}
          </h2>
          <p className="mt-5 text-base text-white/55 leading-relaxed max-w-xl mx-auto">
            {c.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href={localePath(locale, "/contact")}
              className="btn-primary !px-9 !py-3.5 !text-base group"
            >
              <span>{c.primary}</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !px-9 !py-3.5 !text-base flex items-center gap-2"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{c.whatsapp}</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-white/45">
            {c.directEmailPrefix}{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-primary hover:underline font-medium">
              {siteConfig.contact.email}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
