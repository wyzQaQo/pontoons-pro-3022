import { HeroSection } from "@/components/sections/hero-section"
import { CoreSolutionsSection } from "@/components/sections/core-solutions-section"
import { CertificationMarquee } from "@/components/sections/certification-marquee"
import { BuoyancyCalculator } from "@/components/interactive/buoyancy-calculator"
import { FeaturesSection } from "@/components/sections/features-section"
import { IndustriesSection } from "@/components/sections/industries-section"
import { StatsSection } from "@/components/sections/stats-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CTASection } from "@/components/sections/cta-section"
import type { Locale } from "@/lib/i18n"

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <HeroSection locale={locale} />
      <CoreSolutionsSection locale={locale} />
      <CertificationMarquee locale={locale} />
      <BuoyancyCalculator locale={locale} />
      <FeaturesSection locale={locale} />
      <IndustriesSection locale={locale} />
      <StatsSection locale={locale} />
      <TestimonialsSection locale={locale} />
      <CTASection locale={locale} />
    </>
  )
}
