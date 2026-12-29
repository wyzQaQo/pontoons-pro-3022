import type { Metadata } from "next"
import { LegalView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/privacy-policy",
  "privacyTitle",
  "privacyDesc"
)

export default function PrivacyPage() {
  return <LegalView locale="en" kind="privacy" />
}
