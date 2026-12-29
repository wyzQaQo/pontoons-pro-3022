import Link from "next/link"
import { Mail, MessageCircle, ArrowRight, X, Sparkles } from "lucide-react"
import { siteConfig } from "@/config/site"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

export function QuickInquiryPopover({ locale }: { locale: Locale }) {
  const m = getMessages(locale).popover
  const popoverId = "quick-inquiry-popover"

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        aria-label={m.triggerAria}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-primary/25 ring-1 ring-white/20 transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>{m.triggerLabel}</span>
      </button>

      <div
        id={popoverId}
        popover="auto"
        role="dialog"
        aria-label={m.title}
        className="quick-inquiry-popover"
      >
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary mb-1">
                <Sparkles size={12} aria-hidden="true" />
                {m.badge}
              </span>
              <h2 className="text-base font-bold leading-snug text-white">{m.title}</h2>
            </div>
            <button
              type="button"
              popoverTarget={popoverId}
              popoverTargetAction="hide"
              aria-label={m.closeAria}
              className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs text-white/60 leading-relaxed mb-4">{m.subtitle}</p>

          <div className="space-y-2.5">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/25 bg-emerald-500/12 px-4 py-3 text-left transition-colors hover:bg-emerald-500/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                  <MessageCircle size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-white">{m.whatsappLabel}</span>
                  <span className="block text-xs text-emerald-200/90 truncate">
                    {siteConfig.contact.whatsappDisplay}
                  </span>
                </div>
              </div>
              <ArrowRight size={15} className="shrink-0 text-emerald-300" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3 text-left transition-colors hover:bg-primary/18"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-white">{m.emailLabel}</span>
                  <span className="block text-xs text-primary/90 truncate">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </div>
              <ArrowRight size={15} className="shrink-0 text-primary" aria-hidden="true" />
            </a>

            <Link
              href={localePath(locale, "/contact")}
              className="btn-primary w-full !py-2.5 !text-xs mt-1"
            >
              {m.formCta}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
