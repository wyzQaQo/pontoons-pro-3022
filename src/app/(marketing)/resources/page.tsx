import type { Metadata } from "next"
import { ResourcesView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/resources",
  "resourcesTitle",
  "resourcesDesc"
)

export default function ResourcesPage() {
  return <ResourcesView locale="en" />
}
