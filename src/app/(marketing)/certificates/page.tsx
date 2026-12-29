import type { Metadata } from "next"
import { CertificatesView } from "@/components/pages/subpages-views"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/certificates",
  "certificatesTitle",
  "certificatesDesc"
)

export default function CertificatesPage() {
  return <CertificatesView locale="en" />
}
