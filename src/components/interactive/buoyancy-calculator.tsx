"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { Calculator, Anchor, Ship, Sun, Boxes, Ruler, ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

type DockProfile = "fpv" | "workboat" | "standard" | "industrial"

export function BuoyancyCalculator({ locale = "en" }: { locale?: Locale }) {
  const [length, setLength] = useState("20")
  const [width, setWidth] = useState("2")
  const [dockType, setDockType] = useState<DockProfile>("fpv")

  const c = getMessages(locale).calculator
  const m = getMessages(locale)

  const results = useMemo(() => {
    const l = Math.max(0, parseFloat(length) || 0)
    const w = Math.max(0, parseFloat(width) || 0)
    const area = l * w

    const configMap: Record<
      DockProfile,
      { modulesPerSqm: number; buoyancyPerSqm: number; cbmPerModule: number; pinRatio: number; boltRatio: number }
    > = {
      fpv: { modulesPerSqm: 4, buoyancyPerSqm: 350, cbmPerModule: 0.11, pinRatio: 0.9, boltRatio: 0.65 },
      workboat: { modulesPerSqm: 8, buoyancyPerSqm: 700, cbmPerModule: 0.11, pinRatio: 0.95, boltRatio: 0.7 },
      standard: { modulesPerSqm: 4, buoyancyPerSqm: 350, cbmPerModule: 0.11, pinRatio: 0.85, boltRatio: 0.6 },
      industrial: { modulesPerSqm: 1, buoyancyPerSqm: 1000, cbmPerModule: 0.5, pinRatio: 1.2, boltRatio: 0.8 },
    }

    const cfg = configMap[dockType]
    const totalPontoons = Math.ceil(area * cfg.modulesPerSqm)
    const totalBuoyancyKg = Math.round(area * cfg.buoyancyPerSqm)
    const totalBuoyancyTons = (totalBuoyancyKg / 1000).toFixed(1)
    const shortPins = Math.ceil(totalPontoons * cfg.pinRatio)
    const sideBolts = Math.ceil(totalPontoons * cfg.boltRatio)
    const totalCBM = (totalPontoons * cfg.cbmPerModule).toFixed(1)

    return {
      area,
      totalPontoons,
      totalBuoyancyTons,
      shortPins,
      sideBolts,
      totalCBM,
    }
  }, [length, width, dockType])

  const guidanceText: Record<DockProfile, string> = {
    fpv: c.capacityFpv,
    workboat: c.capacityWorkboat,
    standard: c.capacityStandard,
    industrial: c.capacityIndustrial,
  }

  return (
    <section className="section-padding relative cv-auto">
      <div className="absolute inset-0 ocean-bottom pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading eyebrow={c.eyebrow} heading={c.heading} description={c.description} />

        <p className="mt-8 text-white/55 leading-relaxed max-w-5xl mx-auto text-center">
          {m.internalLinks.exploreSystems}
          <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Modular Floating Docks
          </Link>
          ,{" "}
          <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            HDPE Modular Pontoon Cube PP-5050
          </Link>
          ,{" "}
          <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            FPV O&M Modular Floating Walkway FW-500
          </Link>
          ,{" "}
          <Link href={localePath(locale, "/products/workboat-berthing-dock-wb700")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Commercial Workboat Floating Dock WB-700
          </Link>
          .
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2 glass-card p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calculator size={20} className="text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{c.dimensionsTitle}</h3>
                <p className="text-xs text-white/45">{c.dimensionsSubtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-xs font-medium text-white/55 mb-2">{c.dockTypeLabel}</span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "fpv", label: c.types.fpv, icon: <Sun size={14} aria-hidden="true" /> },
                      { id: "workboat", label: c.types.workboat, icon: <Ship size={14} aria-hidden="true" /> },
                      { id: "standard", label: c.types.standard, icon: <Anchor size={14} aria-hidden="true" /> },
                      { id: "industrial", label: c.types.industrial, icon: <Boxes size={14} aria-hidden="true" /> },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDockType(opt.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        dockType === opt.id
                          ? "bg-primary/20 text-primary border border-primary/40"
                          : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="calc-length" className="block text-xs font-medium text-white/55 mb-2">
                  {c.lengthLabel}
                </label>
                <input
                  id="calc-length"
                  type="number"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  min="1"
                  max="1000"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="calc-width" className="block text-xs font-medium text-white/55 mb-2">
                  {c.widthLabel}
                </label>
                <input
                  id="calc-width"
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  min="1"
                  max="500"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <Link
              href={`${localePath(locale, "/contact")}?area=${results.area.toFixed(1)}&pontoons=${results.totalPontoons}&type=${dockType}`}
              className="btn-accent w-full justify-center !py-3 !text-sm group"
            >
              <span>{c.generateRfq}</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${length}-${width}-${dockType}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="glass-card p-6 md:p-8 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Ruler size={18} className="text-primary" aria-hidden="true" />
                    <h3 className="font-semibold text-sm">{c.resultsTitle}</h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <ResultCard label={c.areaLabel} value={`${results.area.toFixed(1)} m²`} />
                    <ResultCard label={c.pontoonsLabel} value={results.totalPontoons.toLocaleString()} highlight />
                    <ResultCard label={c.buoyancyLabel} value={`${results.totalBuoyancyTons} ${c.tonsUnit}`} />
                    <ResultCard label={c.pinsLabel} value={results.shortPins.toLocaleString()} />
                    <ResultCard label={c.boltsLabel} value={results.sideBolts.toLocaleString()} />
                    <ResultCard label={c.cbmLabel} value={`${results.totalCBM} m³`} />
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20">
                    <p className="text-xs font-semibold text-primary mb-1">{c.capacityHeading}</p>
                    <p className="text-sm text-white/75 leading-relaxed">{guidanceText[dockType]}</p>
                  </div>
                </div>

                <p className="mt-5 text-xs text-white/40 leading-relaxed">{c.disclaimer}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResultCard({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className="glass p-4 rounded-xl text-center">
      <p className={`text-xl md:text-2xl font-bold ${highlight ? "text-gradient" : "text-white"}`}>
        {value}
      </p>
      <p className="text-xs text-white/45 mt-1">{label}</p>
    </div>
  )
}
