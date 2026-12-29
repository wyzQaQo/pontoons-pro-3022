import { Inter } from "next/font/google"
import { OrganizationSchema, WebSiteSchema } from "@/components/structured-data"
import GoogleAnalytics from "@/app/components/GoogleAnalytics"
import { MainNav } from "@/components/layout/main-nav"
import { SiteFooter } from "@/components/layout/site-footer"
import { QuickInquiryPopover } from "@/components/layout/quick-inquiry-popover"
import type { Locale } from "@/lib/i18n"
import "@/app/globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="scroll-progress-bar" aria-hidden="true" />
        <GoogleAnalytics />
        <OrganizationSchema />
        <WebSiteSchema />
        <div className="noise-overlay" aria-hidden="true" />
        <MainNav locale={locale} />
        <main className="min-h-screen">{children}</main>
        <SiteFooter locale={locale} />
        <QuickInquiryPopover locale={locale} />
      </body>
    </html>
  )
}
