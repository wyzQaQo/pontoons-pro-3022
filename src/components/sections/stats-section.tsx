"use client"

import { motion } from "motion/react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Gauge, Layers, Thermometer, Anchor } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const icons = [
  <Gauge key="gauge" size={24} aria-hidden="true" />,
  <Layers key="layers" size={24} aria-hidden="true" />,
  <Thermometer key="temp" size={24} aria-hidden="true" />,
  <Anchor key="anchor" size={24} aria-hidden="true" />,
]

export function StatsSection({ locale = "en" }: { locale?: Locale }) {
  const b = getMessages(locale).benchmarks

  return (
    <section className="relative py-20 md:py-28 cv-auto">
      <div className="absolute inset-0 ocean-radial pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow={b.eyebrow}
          heading={b.heading}
          description={b.description}
          align="center"
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {b.items.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card p-6 text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary group-hover:bg-primary/15 transition-colors">
                {icons[i % icons.length]}
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</p>
              <p className="text-xs text-white/50 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
