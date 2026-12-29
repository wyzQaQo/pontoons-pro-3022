import Link from "next/link"
import { SiteShell } from "@/components/layout/site-shell"

export default function NotFound() {
  return (
    <SiteShell locale="en">
      <div className="pt-36 pb-28 text-center px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">404</p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Page Not Found</h1>
        <p className="text-white/55 max-w-md mx-auto mb-8">
          The page you requested does not exist or is not available in this language.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/" className="btn-primary !px-7">
            Back to Home
          </Link>
          <Link href="/products" className="btn-outline !px-7">
            Browse Products
          </Link>
        </div>
      </div>
    </SiteShell>
  )
}
