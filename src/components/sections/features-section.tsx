"use client"

import { motion } from "motion/react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Shield, Gauge, Footprints, Waves, Anchor, Wrench } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const featureIcons = [
  <Shield key="shield" size={22} aria-hidden="true" />,
  <Gauge key="gauge" size={22} aria-hidden="true" />,
  <Footprints key="foot" size={22} aria-hidden="true" />,
  <Waves key="waves" size={22} aria-hidden="true" />,
  <Anchor key="anchor" size={22} aria-hidden="true" />,
  <Wrench key="wrench" size={22} aria-hidden="true" />,
]

export function FeaturesSection({ locale = "en" }: { locale?: Locale }) {
  const f = getMessages(locale).features

  return (
    <section className="section-padding relative cv-auto">
      <div className="absolute inset-0 ocean-radial pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading eyebrow={f.eyebrow} heading={f.heading} description={f.description} />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {f.items.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="card-cq"
            >
              <div className="glass-card p-6 h-full group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary/15 transition-colors">
                  {featureIcons[i % featureIcons.length]}
                </div>
                <h3 className="font-semibold mb-2 text-base">{feature.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
