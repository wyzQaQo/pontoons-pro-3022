import type { Metadata } from "next"
import { QualityView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/quality",
  "qualityTitle",
  "qualityDesc"
)

export default function QualityPage() {
  return <QualityView locale="en" />
}
