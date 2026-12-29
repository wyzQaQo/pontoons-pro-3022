"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "motion/react"
import { SectionHeading } from "@/components/ui/section-heading"
import { ChevronLeft, ChevronRight, Layers } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function TestimonialsSection({ locale = "en" }: { locale?: Locale }) {
  const dp = getMessages(locale).deploymentProfiles
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % dp.items.length)
  }, [dp.items.length])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + dp.items.length) % dp.items.length)
  }, [dp.items.length])

  const active = dp.items[current]

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
  }

  return (
    <section className="section-padding relative cv-auto">
      <div className="absolute inset-0 ocean-radial pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading eyebrow={dp.eyebrow} heading={dp.heading} description={dp.description} />

        <div className="mt-14 max-w-3xl mx-auto relative">
          <div className="glass-card p-8 md:p-10 min-h-[280px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.title}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold mb-4">
                  <Layers size={13} aria-hidden="true" />
                  <span>{active.sector}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{active.title}</h3>
                <p className="text-sm md:text-base text-white/65 leading-relaxed">{active.summary}</p>
                <p className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-primary/90">
                  {active.specs}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prev}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={dp.prev}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <div className="flex gap-2">
                {dp.items.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      setDirection(i > current ? 1 : -1)
                      setCurrent(i)
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === current ? "bg-primary w-6" : "bg-white/25 w-2 hover:bg-white/45"
                    }`}
                    aria-label={item.title}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={dp.next}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
