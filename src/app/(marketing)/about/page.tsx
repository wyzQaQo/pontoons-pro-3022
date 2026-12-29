import type { Metadata } from "next"
import { AboutView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata("en", "/about", "aboutTitle", "aboutDesc")

export default function AboutPage() {
  return <AboutView locale="en" />
}
