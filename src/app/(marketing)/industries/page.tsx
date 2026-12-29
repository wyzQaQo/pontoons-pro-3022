import type { Metadata } from "next"
import { IndustriesView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/industries",
  "industriesTitle",
  "industriesDesc"
)

export default function IndustriesPage() {
  return <IndustriesView locale="en" />
}
