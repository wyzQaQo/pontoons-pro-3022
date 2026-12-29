"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/site"
import {
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  localePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n"
import { getMessages } from "@/lib/messages"
import { Menu, X, ChevronDown, Globe } from "lucide-react"

interface NavItem {
  title: string
  href: string
  children?: { title: string; href: string }[]
}

export function MainNav({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/"
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null)
  const [openDropdown, setOpenDropdown] = useState<{ path: string; key: string } | null>(null)

  const mobileOpen = mobileMenuPath === pathname
  const activeDropdown = openDropdown && openDropdown.path === pathname ? openDropdown.key : null
  const handleSetDropdown = (key: string | null) =>
    setOpenDropdown(key ? { path: pathname, key } : null)

  const m = getMessages(locale).nav
  const { path: canonicalPath } = stripLocalePrefix(pathname)

  const navItems: NavItem[] = useMemo(
    () => [
      { title: m.home, href: localePath(locale, "/") },
      {
        title: m.solutions,
        href: localePath(locale, "/products"),
        children: [
          { title: m.sub.fpvWalkways, href: localePath(locale, "/products/fpv-om-walkway-fw500") },
          { title: m.sub.workboatDocks, href: localePath(locale, "/products/workboat-berthing-dock-wb700") },
          { title: m.sub.floatingSolar, href: localePath(locale, "/products/floating-solar") },
          { title: "─", href: "#divider" },
          { title: m.sub.floatingDocks, href: localePath(locale, "/products/floating-docks") },
          { title: m.sub.modularCubes, href: localePath(locale, "/products/standard-modular-pontoon-pp5050") },
          { title: m.sub.jetSkiDock, href: localePath(locale, "/products/jet-ski-drive-on-dock-jd300") },
          { title: m.sub.industrialPlatforms, href: localePath(locale, "/products/industrial-platforms") },
          { title: m.sub.allProducts, href: localePath(locale, "/products") },
        ],
      },
      { title: m.industries, href: localePath(locale, "/industries") },
      {
        title: m.resources,
        href: localePath(locale, "/resources"),
        children: [
          { title: m.sub.techLibrary, href: localePath(locale, "/resources") },
          { title: m.calculator, href: localePath(locale, "/resources/calculator") },
          { title: m.sub.blogGuides, href: localePath(locale, "/blog") },
        ],
      },
      {
        title: m.about,
        href: localePath(locale, "/about"),
        children: [
          { title: m.sub.ourStory, href: localePath(locale, "/about") },
          { title: m.sub.manufacturing, href: localePath(locale, "/factory") },
          { title: m.sub.qualityControl, href: localePath(locale, "/quality") },
          { title: m.sub.standards, href: localePath(locale, "/certificates") },
        ],
      },
      { title: m.contact, href: localePath(locale, "/contact") },
    ],
    [locale, m]
  )

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glass border-b border-white/5 py-3" : "bg-background/40 backdrop-blur-md py-4"
      )}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
        <Link href={localePath(locale, "/")} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight">
            {siteConfig.name}
            <span className="text-primary">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavItemDesktop
              key={item.href}
              item={item}
              pathname={pathname}
              openDropdown={activeDropdown}
              setOpenDropdown={handleSetDropdown}
            />
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {/* Language Switcher */}
          <div
            aria-label={m.languageLabel}
            className="inline-flex items-center gap-0.5 rounded-full glass px-2 py-1"
          >
            <Globe size={13} className="text-white/45 mx-1" aria-hidden="true" />
            {SUPPORTED_LOCALES.map((targetLocale) => {
              const isCurrent = targetLocale === locale
              return (
                <Link
                  key={targetLocale}
                  href={localePath(targetLocale, canonicalPath)}
                  hrefLang={targetLocale}
                  title={LOCALE_LABELS[targetLocale].native}
                  className={cn(
                    "px-2 py-1 rounded-full text-xs font-semibold transition-colors",
                    isCurrent
                      ? "bg-primary/20 text-primary"
                      : "text-white/55 hover:text-white hover:bg-white/10"
                  )}
                >
                  {LOCALE_LABELS[targetLocale].short}
                </Link>
              )
            })}
          </div>

          <Link
            href={localePath(locale, "/resources/calculator")}
            className="btn-outline !px-4 !py-2 !text-xs"
          >
            {m.calculator}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="btn-primary !px-4 !py-2 !text-xs"
          >
            {m.getQuote}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-white/80 hover:text-white transition-colors"
          onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
          aria-label={m.menuToggle}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden glass-strong border-t border-white/10 max-h-[85dvh] overflow-y-auto">
          <nav className="max-w-[1400px] mx-auto px-4 py-4 flex flex-col gap-1">
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-xl bg-white/5">
              <span className="text-xs text-white/50 flex items-center gap-1.5">
                <Globe size={13} aria-hidden="true" />
                {m.languageLabel}
              </span>
              <div className="flex items-center gap-1">
                {SUPPORTED_LOCALES.map((targetLocale) => (
                  <Link
                    key={targetLocale}
                    href={localePath(targetLocale, canonicalPath)}
                    hrefLang={targetLocale}
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-semibold transition-colors",
                      targetLocale === locale
                        ? "bg-primary/20 text-primary"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {LOCALE_LABELS[targetLocale].short}
                  </Link>
                ))}
              </div>
            </div>

            {navItems.map((item) => (
              <NavItemMobile key={item.href} item={item} pathname={pathname} />
            ))}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
              <Link href={localePath(locale, "/resources/calculator")} className="btn-outline justify-center">
                {m.calculator}
              </Link>
              <Link href={localePath(locale, "/contact")} className="btn-primary justify-center">
                {m.getQuote}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function NavItemDesktop({
  item,
  pathname,
  openDropdown,
  setOpenDropdown,
}: {
  item: NavItem
  pathname: string
  openDropdown: string | null
  setOpenDropdown: (key: string | null) => void
}) {
  const isHome = item.href === "/" || /^\/(es|fr|de)$/.test(item.href)
  const isActive = pathname === item.href || (!isHome && pathname.startsWith(item.href))
  const hasChildren = Boolean(item.children && item.children.length > 0)
  const isOpen = openDropdown === item.href

  return (
    <div
      className="relative"
      onMouseEnter={() => hasChildren && setOpenDropdown(item.href)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200",
          isActive
            ? "text-white bg-white/10"
            : "text-white/65 hover:text-white hover:bg-white/5"
        )}
      >
        {item.title}
        {hasChildren && (
          <ChevronDown
            size={14}
            className={cn("transition-transform duration-200", isOpen && "rotate-180")}
          />
        )}
      </Link>
      {hasChildren && isOpen && (
        <div className="absolute top-full left-0 pt-2 w-60">
          <div className="glass-strong rounded-2xl py-2 shadow-2xl shadow-black/50 animate-scale-in origin-top">
            {item.children!.map((child) =>
              child.title === "─" ? (
                <div key={child.href} className="my-1 border-t border-white/10" />
              ) : (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "block px-4 py-2 text-sm transition-colors",
                    pathname === child.href
                      ? "text-primary bg-primary/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  )}
                >
                  {child.title}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function NavItemMobile({ item, pathname }: { item: NavItem; pathname: string }) {
  const isHome = item.href === "/" || /^\/(es|fr|de)$/.test(item.href)
  const isActive = pathname === item.href || (!isHome && pathname.startsWith(item.href))

  return (
    <div>
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
          isActive ? "text-primary bg-primary/10" : "text-white/75 hover:text-white hover:bg-white/5"
        )}
      >
        {item.title}
      </Link>
      {item.children && (
        <div className="ml-4 mt-1 space-y-1">
          {item.children
            .filter((child) => child.title !== "─")
            .map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="block px-3 py-1.5 rounded-xl text-sm text-white/55 hover:text-white transition-colors"
              >
                {child.title}
              </Link>
            ))}
        </div>
      )}
    </div>
  )
}
