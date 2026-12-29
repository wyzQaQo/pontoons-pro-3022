import type { Metadata } from "next"
import { BlogListView } from "@/components/pages/blog-list-view"
import { buildSectionMetadata } from "@/lib/metadata-helpers"

export const metadata: Metadata = buildSectionMetadata("en", "/blog", "blogTitle", "blogDesc")

export default function BlogPage() {
  return <BlogListView locale="en" />
}
