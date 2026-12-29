import type { Metadata } from "next"
import { ContactView } from "@/components/pages/contact-view"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/contact",
  "contactTitle",
  "contactDesc"
)

export default function ContactPage() {
  return <ContactView locale="en" />
}
