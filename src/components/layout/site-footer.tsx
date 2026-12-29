import Link from "next/link"
import { siteConfig } from "@/config/site"
import { SUPPORTED_LOCALES, LOCALE_LABELS, localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { Anchor, Mail, MessageCircle, Globe } from "lucide-react"

export function SiteFooter({ locale }: { locale: Locale }) {
  const f = getMessages(locale).footer

  return (
    <footer className="border-t border-white/5 bg-background cv-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link href={localePath(locale, "/")} className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Anchor size={16} className="text-white" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold">
                {siteConfig.name}
                <span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 max-w-sm leading-relaxed mb-6">{f.description}</p>

            <div className="flex flex-wrap items-center gap-2">
              <Globe size={14} className="text-white/40" aria-hidden="true" />
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, "/")}
                  hrefLang={loc}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    loc === locale
                      ? "bg-primary/15 text-primary border border-primary/25"
                      : "glass text-white/55 hover:text-white"
                  }`}
                >
                  {LOCALE_LABELS[loc].native}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35 mb-4">
              {f.productsHeading}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={localePath(locale, "/products/fpv-om-walkway-fw500")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.fpvWalkways}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products/workboat-berthing-dock-wb700")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.workboatDocks}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products/floating-docks")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.floatingDocks}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products/floating-solar")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.floatingSolar}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products/accessories")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.accessories}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35 mb-4">
              {f.companyHeading}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={localePath(locale, "/about")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.aboutUs}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/factory")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.manufacturing}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/quality")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.qualityControl}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/certificates")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.standards}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/resources/calculator")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.calculator}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/blog")}
                  className="text-sm text-white/55 hover:text-white transition-colors"
                >
                  {f.blog}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35 mb-4">
              {f.contactHeading}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-sm text-white/65 hover:text-primary transition-colors"
                >
                  <Mail size={14} className="text-primary shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/65 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  {f.whatsappCta}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}). {f.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={localePath(locale, "/privacy-policy")}
              className="text-xs text-white/35 hover:text-white/65 transition-colors"
            >
              {f.privacy}
            </Link>
            <Link
              href={localePath(locale, "/terms-of-service")}
              className="text-xs text-white/35 hover:text-white/65 transition-colors"
            >
              {f.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
