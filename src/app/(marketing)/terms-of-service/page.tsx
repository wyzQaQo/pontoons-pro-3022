import type { Metadata } from "next"
import { LegalView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/terms-of-service",
  "termsTitle",
  "termsDesc"
)

export default function TermsPage() {
  return <LegalView locale="en" kind="terms" />
}
