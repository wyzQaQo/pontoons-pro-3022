"use client"

import { motion } from "motion/react"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function CertificationMarquee({ locale = "en" }: { locale?: Locale }) {
  const m = getMessages(locale).marquee

  return (
    <section className="border-y border-white/5 py-8 overflow-hidden cv-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 mb-4">
        <p className="text-xs text-white/35 text-center uppercase tracking-[0.2em] font-medium">
          {m.label}
        </p>
      </div>
      <motion.div
        className="flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[...m.items, ...m.items].map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="glass px-5 py-2.5 rounded-full text-sm font-medium text-white/70 whitespace-nowrap shrink-0"
          >
            {item}
          </div>
        ))}
      </motion.div>
    </section>
  )
}
