import en from "@/messages/en.json"
import es from "@/messages/es.json"
import fr from "@/messages/fr.json"
import de from "@/messages/de.json"
import type { Locale } from "@/lib/i18n"

export type Messages = typeof en

const MESSAGES_MAP: Record<Locale, Messages> = {
  en,
  es,
  fr,
  de,
}

export function getMessages(locale: Locale): Messages {
  return MESSAGES_MAP[locale] ?? en
}
