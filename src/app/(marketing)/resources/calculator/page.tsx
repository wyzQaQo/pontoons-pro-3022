import type { Metadata } from "next"
import { BuoyancyCalculator } from "@/components/interactive/buoyancy-calculator"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/resources/calculator",
  "calculatorTitle",
  "calculatorDesc"
)

export default function CalculatorPage() {
  return (
    <div className="pt-20">
      <BuoyancyCalculator locale="en" />
    </div>
  )
}
