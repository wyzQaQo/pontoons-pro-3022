export interface NavItem {
  title: string
  href: string
  disabled?: boolean
  external?: boolean
  children?: NavItem[]
}

export interface MarketingConfig {
  mainNav: NavItem[]
}

export const marketingConfig: MarketingConfig = {
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Solutions",
      href: "/products",
      children: [
        { title: "FPV O&M Walkways", href: "/products/fpv-om-walkway-fw500" },
        { title: "Workboat Floating Docks", href: "/products/workboat-berthing-dock-wb700" },
        { title: "Floating Solar PV", href: "/products/floating-solar" },
        { title: "─", href: "#divider" },
        { title: "Floating Dock Systems", href: "/products/floating-docks" },
        { title: "Modular Pontoon Cubes", href: "/products/standard-modular-pontoon-pp5050" },
        { title: "Jet Ski Drive-On Docks", href: "/products/jet-ski-drive-on-dock-jd300" },
        { title: "Industrial Platforms", href: "/products/industrial-platforms" },
        { title: "All Products", href: "/products" },
      ],
    },
    {
      title: "Industries",
      href: "/industries",
    },
    {
      title: "Resources",
      href: "/resources",
      children: [
        { title: "Engineering Resources", href: "/resources" },
        { title: "Buoyancy Calculator", href: "/resources/calculator" },
        { title: "Technical Articles", href: "/blog" },
      ],
    },
    {
      title: "About",
      href: "/about",
      children: [
        { title: "About PontoonPro", href: "/about" },
        { title: "Manufacturing Process", href: "/factory" },
        { title: "Quality Control", href: "/quality" },
        { title: "Standards & Testing", href: "/certificates" },
      ],
    },
    {
      title: "Contact",
      href: "/contact",
    },
  ],
}
