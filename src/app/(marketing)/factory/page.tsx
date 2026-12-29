import type { Metadata } from "next"
import { FactoryView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/factory",
  "factoryTitle",
  "factoryDesc"
)

export default function FactoryPage() {
  return <FactoryView locale="en" />
}
