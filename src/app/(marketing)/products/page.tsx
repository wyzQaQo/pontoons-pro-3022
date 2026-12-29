import type { Metadata } from "next"
import { ProductsCatalogView } from "@/components/pages/products-catalog-view"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata(
  "en",
  "/products",
  "productsTitle",
  "productsDesc"
)

export default function ProductsPage() {
  return <ProductsCatalogView locale="en" />
}
