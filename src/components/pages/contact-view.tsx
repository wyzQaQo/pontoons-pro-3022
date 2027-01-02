"use client"

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "motion/react"
import { siteConfig } from "@/config/site"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { ExploreLinks } from "@/components/ui/explore-links"
import { Mail, MessageCircle, Clock, Send, ArrowRight, CheckCircle } from "lucide-react"

function ContactFormCard({ locale }: { locale: Locale }) {
  const c = getMessages(locale).contactPage
  const params = useSearchParams()

  const area = params.get("area")
  const pontoons = params.get("pontoons")
  const typeParam = params.get("type") || ""
  const productParam = params.get("product")
  const datasheetParam = params.get("datasheet")

  const initialMessage =
    area && pontoons
      ? `Buoyancy Calculator Config: ${area} m², ~${pontoons} HDPE modules (${typeParam || "standard"}). Please prepare preliminary BOM & CIF/FOB quote.`
      : productParam
        ? `Requesting engineering quote for: ${productParam}`
        : datasheetParam
          ? `Requesting technical datasheet & CAD files (STEP/DWG) for: ${datasheetParam}`
          : ""

  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: typeParam,
    message: initialMessage,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const mailSubject = encodeURIComponent(
    `[100pontoon.com RFQ] ${formData.interest || "Floating System"} - ${formData.company || formData.name}`
  )
  const mailBody = encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nCategory: ${formData.interest}\n\nSpecifications:\n${formData.message}`
  )
  const waText = encodeURIComponent(
    `Hello PontoonPro (100pontoon.com), I am ${formData.name} (${formData.company || formData.email}). Interest: ${formData.interest || "HDPE Pontoons"}. Specs: ${formData.message}`
  )

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 md:p-10 text-center"
      >
        <CheckCircle size={48} className="text-success mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-xl font-bold mb-2">{c.thankYouTitle}</h2>
        <p className="text-sm text-white/60 mb-6 leading-relaxed">{c.thankYouDesc}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-5">
          <a
            href={`mailto:${siteConfig.contact.email}?subject=${mailSubject}&body=${mailBody}`}
            className="btn-primary !px-6 !py-3 !text-sm"
          >
            <Mail size={15} aria-hidden="true" />
            {c.openMailClient}
          </a>
          <a
            href={`${siteConfig.contact.whatsappUrl}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !px-6 !py-3 !text-sm"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {c.sendWhatsApp}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs text-white/45 hover:text-white underline cursor-pointer"
        >
          {c.submitAnother}
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
      <p className="form-validation-hint hidden rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">
        {c.validationHint}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="rfq-name" className="block text-xs font-medium text-white/60 mb-2">
            {c.fields.name}
          </label>
          <input
            id="rfq-name"
            required
            minLength={2}
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/45 transition-colors"
            placeholder={c.fields.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="rfq-email" className="block text-xs font-medium text-white/60 mb-2">
            {c.fields.email}
          </label>
          <input
            id="rfq-email"
            required
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/45 transition-colors"
            placeholder={c.fields.emailPlaceholder}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="rfq-company" className="block text-xs font-medium text-white/60 mb-2">
            {c.fields.company}
          </label>
          <input
            id="rfq-company"
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/45 transition-colors"
            placeholder={c.fields.companyPlaceholder}
          />
        </div>
        <div>
          <label htmlFor="rfq-phone" className="block text-xs font-medium text-white/60 mb-2">
            {c.fields.phone}
          </label>
          <input
            id="rfq-phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/45 transition-colors"
            placeholder={c.fields.phonePlaceholder}
          />
        </div>
      </div>

      <div>
        <label htmlFor="rfq-interest" className="block text-xs font-medium text-white/60 mb-2">
          {c.fields.interest}
        </label>
        <select
          id="rfq-interest"
          value={formData.interest}
          onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-primary/45 transition-colors"
        >
          <option value="" className="bg-surface">
            {c.fields.selectCategory}
          </option>
          <option value="fpv" className="bg-surface">
            {c.fields.interestFpv}
          </option>
          <option value="workboat" className="bg-surface">
            {c.fields.interestWorkboat}
          </option>
          <option value="floating-docks" className="bg-surface">
            {c.fields.interestMarina}
          </option>
          <option value="floating-solar" className="bg-surface">
            {c.fields.interestSolar}
          </option>
          <option value="accessories" className="bg-surface">
            {c.fields.interestHardware}
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="rfq-message" className="block text-xs font-medium text-white/60 mb-2">
          {c.fields.message}
        </label>
        <textarea
          id="rfq-message"
          required
          minLength={10}
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="mwg-textarea w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/45 transition-colors"
          placeholder={c.fields.messagePlaceholder}
        />
      </div>

      <button type="submit" className="btn-primary w-full !py-3.5 group cursor-pointer">
        <Send size={16} aria-hidden="true" />
        <span>{c.fields.submit}</span>
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </form>
  )
}

export function ContactView({ locale }: { locale: Locale }) {
  const c = getMessages(locale).contactPage

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {c.eyebrow}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{c.heading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {c.description}
            {" "}
            <ExploreLinks locale={locale} slugs={["fpv-om-walkway-fw500", "workboat-berthing-dock-wb700", "standard-modular-pontoon-pp5050"]} />
          </p>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            <ExploreLinks
              locale={locale}
              slugs={[
                "standard-modular-pontoon-pp5050",
                "fpv-om-walkway-fw500",
                "fpv-inverter-transformer-platform-fp1200",
                "workboat-berthing-dock-wb700",
                "mooring-cleat-anchor-kit-mc500",
                "aluminum-access-gangway-ag400",
              ]}
            />
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-5">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="glass-card p-5 flex items-start gap-4 hover:border-primary/35 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Mail size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/45 mb-1">{c.emailLabel}</p>
                <p className="text-sm font-semibold text-white">{siteConfig.contact.email}</p>
              </div>
            </a>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-start gap-4 hover:border-emerald-400/35 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
                <MessageCircle size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/45 mb-1">{c.whatsappLabel}</p>
                <p className="text-sm font-semibold text-emerald-300">
                  {siteConfig.contact.whatsappDisplay}
                </p>
                <p className="text-xs text-white/45 mt-0.5">{c.whatsappSub}</p>
              </div>
            </a>

            <div className="glass-card p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Clock size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/45 mb-1">{c.responseLabel}</p>
                <p className="text-sm font-medium text-white">{c.responseValue}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Suspense fallback={<div className="glass-card p-8 h-96 animate-pulse" />}>
              <ContactFormCard locale={locale} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
