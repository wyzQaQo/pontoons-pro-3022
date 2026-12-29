import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BuoyancyCalculator } from "@/components/interactive/buoyancy-calculator"
import { isNonDefaultLocale } from "@/lib/i18n"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) return {}
  return buildSectionMetadata(locale, "/resources/calculator", "calculatorTitle", "calculatorDesc")
}

export default async function LocaleCalculatorPage({ params }: PageProps) {
  const { locale } = await params
  if (!isNonDefaultLocale(locale)) notFound()
  return (
    <div className="pt-20">
      <BuoyancyCalculator locale={locale} />
    </div>
  )
}
