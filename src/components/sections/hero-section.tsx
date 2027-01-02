"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { ExploreLinks } from "@/components/ui/explore-links"

export function HeroSection({ locale = "en" }: { locale?: Locale }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const h = getMessages(locale).hero

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      time += 0.005
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let w = 0; w < 3; w++) {
        ctx.beginPath()
        const offset = w * 0.3
        const amplitude = 20 + w * 15
        const frequency = 0.003 + w * 0.001
        const baseY = canvas.height * (0.6 + w * 0.12)

        ctx.moveTo(0, canvas.height)
        for (let x = 0; x <= canvas.width; x += 4) {
          const y =
            baseY +
            Math.sin(x * frequency + time + offset) * amplitude +
            Math.sin(x * 0.008 + time * 0.7) * amplitude * 0.5
          ctx.lineTo(x, y)
        }
        ctx.lineTo(canvas.width, canvas.height)
        ctx.closePath()

        const alpha = 0.04 + w * 0.02
        const hue = 195 + w * 5
        ctx.fillStyle = `hsla(${hue}, 80%, 50%, ${alpha})`
        ctx.fill()
      }

      animationId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  const pills = [
    {
      label: h.pills.fpvWalkway,
      href: localePath(locale, "/products/fpv-om-walkway-fw500"),
      color: "border-primary/35 bg-primary/10 hover:bg-primary/18 text-primary",
    },
    {
      label: h.pills.workboatDock,
      href: localePath(locale, "/products/workboat-berthing-dock-wb700"),
      color: "border-accent/35 bg-accent/10 hover:bg-accent/18 text-accent",
    },
    {
      label: h.pills.modularCube,
      href: localePath(locale, "/products/standard-modular-pontoon-pp5050"),
      color: "border-white/20 bg-white/5 hover:bg-white/10 text-white/85",
    },
    {
      label: h.pills.floatingDock,
      href: localePath(locale, "/products/floating-docks"),
      color: "border-secondary/40 bg-secondary/15 hover:bg-secondary/25 text-sky-300",
    },
  ]

  return (
    <section className="relative min-h-[92dvh] flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" aria-hidden="true" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/60 via-background/40 to-background" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 pt-28 pb-28 md:pt-36 md:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-primary mb-5">
            {h.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06]"
        >
          {h.titlePrefix}{" "}
          <span className="text-gradient">{h.titleHighlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto mt-6 text-base md:text-lg text-white/60 leading-relaxed"
        >
          {h.description}
          {" "}
          <ExploreLinks
            locale={locale}
            slugs={["fpv-om-walkway-fw500", "workboat-berthing-dock-wb700", "standard-modular-pontoon-pp5050"]}
          />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto mt-4 text-sm md:text-base text-white/55 leading-relaxed"
        >
          <ExploreLinks
            locale={locale}
            slugs={[
              "fpv-om-walkway-fw500",
              "workboat-berthing-dock-wb700",
              "fpv-inverter-transformer-platform-fp1200",
              "standard-modular-pontoon-pp5050",
              "heavy-duty-industrial-pontoon-pp1000",
              "jet-ski-drive-on-dock-jd300",
              "floating-solar-pv-system-sp2000",
              "mooring-cleat-anchor-kit-mc500",
            ]}
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link href={localePath(locale, "/contact")} className="btn-primary !px-8 !py-3.5 !text-base group">
            {h.primaryCta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link href={localePath(locale, "/resources/calculator")} className="btn-outline !px-8 !py-3.5 !text-base">
            {h.secondaryCta}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
        >
          {pills.map((pill) => (
            <Link
              key={pill.href}
              href={pill.href}
              className={`px-4 py-2 rounded-full border text-xs md:text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${pill.color}`}
            >
              {pill.label}
            </Link>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12 pt-8 border-t border-white/10"
        >
          {h.specs.map((spec) => (
            <div key={spec.label} className="text-center">
              <p className="text-lg md:text-xl font-bold text-white">{spec.value}</p>
              <p className="text-xs text-white/45 mt-1">{spec.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
