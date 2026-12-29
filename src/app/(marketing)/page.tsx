import type { Metadata } from "next"
import { HomeView } from "@/components/pages/home-view"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata("en", "/", "homeTitle", "homeDesc")

export default function HomePage() {
  return <HomeView locale="en" />
}
