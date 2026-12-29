"use client"

import Link from "next/link"
import { Sun, Ship, Box, Anchor, ArrowRight } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

const linkIcons = [
  <Sun key="sun" size={18} aria-hidden="true" />,
  <Ship key="ship" size={18} aria-hidden="true" />,
  <Box key="box" size={18} aria-hidden="true" />,
  <Anchor key="anchor" size={18} aria-hidden="true" />,
]

export function InternalLinkingSection({
  excludeSlug,
  locale = "en",
}: {
  excludeSlug?: string
  locale?: Locale
}) {
  const m = getMessages(locale)
  const links = m.coreSolutions.cards.filter((card) => card.href !== excludeSlug)

  return (
    <div className="mb-20">
      <h2 className="text-xl font-bold mb-6">{m.productsPage.relatedHeading}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {links.slice(0, 3).map((card, i) => (
          <Link
            key={card.href}
            href={localePath(locale, card.href)}
            className="group glass-card p-5 flex items-start gap-4 border border-white/10 hover:border-primary/40 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
              {linkIcons[i % linkIcons.length]}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-xs text-white/45 leading-relaxed mb-2 line-clamp-2">
                {card.description}
              </p>
              <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                {m.coreSolutions.explore}
                <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
