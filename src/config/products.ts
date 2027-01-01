import type { Locale } from "@/lib/i18n"

export interface LocalizedText {
  en: string
  es: string
  fr: string
  de: string
}

export interface ProductCategory {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  image: string
  imageAlt: string
  localized: Record<
    Locale,
    {
      name: string
      description: string
      imageAlt: string
    }
  >
}

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductFaq {
  question: string
  answer: string
}

export interface ProductLocalizedCopy {
  name: string
  shortDescription: string
  description: string
  imageAlts: string[]
  features: string[]
  applications: string[]
  selectionGuide: string[]
  faqs: ProductFaq[]
}

export interface Product {
  id: string
  name: string
  slug: string
  categoryId: string
  blueOcean?: boolean
  description: string
  shortDescription: string
  features: string[]
  applications: string[]
  selectionGuide: string[]
  specifications: ProductSpec[]
  images: string[]
  imageAlts: string[]
  relatedProducts: string[]
  faqs: ProductFaq[]
  seoKeywords: string[]
  featured: boolean
  order: number
  localized?: Partial<Record<Exclude<Locale, "en">, Partial<ProductLocalizedCopy>>>
}

export const productCategories: ProductCategory[] = [
  {
    id: "floating-solar",
    name: "Floating Solar FPV & O&M Walkways",
    slug: "floating-solar",
    description:
      "UV15 food and marine-grade HMWHDPE floating solar PV mounting systems, O&M maintenance walkways, and inverter service decks for utility reservoirs.",
    icon: "Sun",
    image: "/images/products/fpv-walkway-1.webp",
    imageAlt: "Modular HDPE floating solar FPV O&M walkway spanning across a water reservoir",
    localized: {
      en: {
        name: "Floating Solar FPV & O&M Walkways",
        description:
          "UV15 food and marine-grade HMWHDPE floating solar PV mounting systems, O&M maintenance walkways, and inverter service decks for utility reservoirs.",
        imageAlt: "Modular HDPE floating solar FPV O&M walkway spanning across a water reservoir",
      },
      es: {
        name: "Solar Flotante FPV y Pasarelas O&M",
        description:
          "Pasarelas de mantenimiento O&M, plataformas de inversores y flotadores fotovoltaicos en HMWHDPE UV15 apto para embalses.",
        imageAlt: "Pasarela flotante modular de HDPE para mantenimiento de planta solar FPV sobre embalse",
      },
      fr: {
        name: "Solaire Flottant FPV et Passerelles O&M",
        description:
          "Passerelles O&M, plateformes onduleurs et flotteurs photovoltaïques en HMWHDPE UV15 compatibles avec les réservoirs d'eau.",
        imageAlt: "Passerelle flottante modulaire en PEHD pour maintenance solaire flottante FPV sur réservoir",
      },
      de: {
        name: "Floating-Solar FPV & O&M-Wartungsstege",
        description:
          "FPV-Wartungsstege, Wechselrichter-Plattformen und Solarschwimmer aus UV15-HMWHDPE für Speicherbecken und Stauseen.",
        imageAlt: "Modularer HDPE-Wartungssteg einer Floating-Solar-Anlage auf einem Speicherbecken",
      },
    },
  },
  {
    id: "industrial-platforms",
    name: "Workboat Docks & Industrial Platforms",
    slug: "industrial-platforms",
    description:
      "Heavy-duty modular HMWHDPE floating docks engineered for commercial workboats, harbor service vessels, dredging operations, and offshore platforms.",
    icon: "Building2",
    image: "/images/products/workboat-dock-1.webp",
    imageAlt: "Commercial workboat moored along a modular HDPE floating dock platform",
    localized: {
      en: {
        name: "Workboat Docks & Industrial Platforms",
        description:
          "Heavy-duty modular HMWHDPE floating docks engineered for commercial workboats, harbor service vessels, dredging operations, and offshore platforms.",
        imageAlt: "Commercial workboat moored along a modular HDPE floating dock platform",
      },
      es: {
        name: "Muelles de Trabajo y Plataformas Industriales",
        description:
          "Muelles flotantes modulares de HMWHDPE reforzado para embarcaciones de servicio portuario, patrulleras, dragado y obras marinas.",
        imageAlt: "Embarcación comercial atracada junto a un muelle flotante modular de HDPE",
      },
      fr: {
        name: "Quais de Travail et Plateformes Industrielles",
        description:
          "Quais flottants modulaires HMWHDPE renforcés pour bateaux de travail, vedettes portuaires, dragage et chantiers maritimes.",
        imageAlt: "Bateau de travail commercial amarré à un quai flottant modulaire en PEHD",
      },
      de: {
        name: "Arbeitsboot-Stege & Industrieplattformen",
        description:
          "Belastbare modulare HMWHDPE-Schwimmstege für gewerbliche Arbeitsboote, Hafenbetriebsfahrzeuge, Bagger- und Wasserbaueinsätze.",
        imageAlt: "Gewerbliches Arbeitsboot an einem modularen HDPE-Schwimmsteg im Hafen",
      },
    },
  },
  {
    id: "floating-docks",
    name: "Modular Floating Docks",
    slug: "floating-docks",
    description:
      "Interlocking UV15 HMWHDPE floating dock systems and drive-on PWC platforms for yacht marinas, coastal resorts, and waterfront access.",
    icon: "Anchor",
    image: "/images/solutions/floating-dock.webp",
    imageAlt: "Modular HDPE floating dock walkway extending over calm coastal waters",
    localized: {
      en: {
        name: "Modular Floating Docks",
        description:
          "Interlocking UV15 HMWHDPE floating dock systems and drive-on PWC platforms for yacht marinas, coastal resorts, and waterfront access.",
        imageAlt: "Modular HDPE floating dock walkway extending over calm coastal waters",
      },
      es: {
        name: "Muelles Flotantes Modulares",
        description:
          "Sistemas modulares de cubos HMWHDPE UV15 y plataformas drive-on para marinas, complejos costeros y accesos náuticos.",
        imageAlt: "Muelle flotante modular de HDPE extendiéndose sobre aguas costeras en calma",
      },
      fr: {
        name: "Quais Flottants Modulaires",
        description:
          "Systèmes modulaires de cubes HMWHDPE UV15 et pontons drive-on pour marinas, bases nautiques et aménagements côtiers.",
        imageAlt: "Passerelle modulaire flottante en PEHD s'étendant sur une mer côtière calme",
      },
      de: {
        name: "Modulare Schwimmstege",
        description:
          "Verriegelbare UV15-HMWHDPE-Schwimmstegsysteme und Jet-Ski-Auffahrmodule für Yachthäfen, Resorts und Uferanlagen.",
        imageAlt: "Modularer HDPE-Schwimmsteg über ruhigem Küstengewässer",
      },
    },
  },
  {
    id: "accessories",
    name: "316L Hardware & Accessories",
    slug: "accessories",
    description:
      "Wave-resistant interlocking connection pins, 316L stainless steel mooring cleats, side-tie bolt kits, and marine aluminum access gangways.",
    icon: "Link",
    image: "/images/products/mc500-1.webp",
    imageAlt: "Marine-grade 316L stainless steel dock mooring cleat and anchoring hardware",
    localized: {
      en: {
        name: "316L Hardware & Accessories",
        description:
          "Wave-resistant interlocking connection pins, 316L stainless steel mooring cleats, side-tie bolt kits, and marine aluminum access gangways.",
        imageAlt: "Marine-grade 316L stainless steel dock mooring cleat and anchoring hardware",
      },
      es: {
        name: "Herrajes 316L y Accesorios Marinos",
        description:
          "Pines de conexión resistentes al oleaje, cornamusas de acero inoxidable 316L, pernos laterales y pasarelas de aluminio marino.",
        imageAlt: "Cornamusa marina y herrajes de fondeo en acero inoxidable 316L",
      },
      fr: {
        name: "Accastillage Inox 316L et Accessoires",
        description:
          "Axes de liaison anti-houle, taquets d'amarrage en inox 316L, kits de boulons latéraux et passerelles d'accès en aluminium marin.",
        imageAlt: "Taquet d'amarrage marin et accessoires d'ancrage en acier inoxydable 316L",
      },
      de: {
        name: "316L-Hardware & Stegzubehör",
        description:
          "Wellenfeste Verbindungsbolzen, 316L-Edelstahl-Klampen, Seitenschrauben-Sets und Marine-Aluminium-Gangways.",
        imageAlt: "Marine-Festmacherklampe und Verankerungshardware aus Edelstahl 316L",
      },
    },
  },
]

export const products: Product[] = [
  {
    id: "fpv-om-walkway-fw500",
    name: "FPV O&M Modular Floating Walkway FW-500",
    slug: "fpv-om-walkway-fw500",
    categoryId: "floating-solar",
    blueOcean: true,
    description:
      "Purpose-engineered for utility-scale floating photovoltaic (FPV) reservoirs, the FW-500 O&M walkway combines UV15-stabilized food and marine-grade virgin HMWHDPE blocks with 350+ kg/m² single-layer reserve buoyancy (700 kg/m² double-layer). Molded high-traction anti-slip tread, recessed DC/AC cable routing channels, wave-damping flexible connection pins, and 316L stainless steel mooring brackets keep inspection crews and solar wiring protected across seasonal water-level fluctuations.",
    shortDescription:
      "UV15 food/marine HMWHDPE floating solar O&M walkway with 350+ kg/m² buoyancy, wet anti-slip tread, cable channel, and 316L anchoring.",
    features: [
      "UV15-stabilized food & marine-grade virgin HMWHDPE suitable for drinking-water reservoirs",
      "350+ kg/m² single-layer buoyancy (700 kg/m² double-layer for heavy O&M carts)",
      "Molded diamond/radial anti-slip deck surface (wet COF >= 0.65) with rapid water drainage",
      "Wave-resistant flexible interlocking pins absorb reservoir chop without joint fatigue",
      "Integrated recessed cable corridor for DC string home-runs and O&M power lines",
      "316L marine stainless steel mooring brackets, pile guides, and side-tie bolts",
    ],
    applications: [
      "Utility-scale floating solar (FPV) main and perimeter O&M catwalks",
      "Floating PV island-to-shore technician and cable access bridges",
      "Hydropower dam and drinking-water reservoir solar maintenance corridors",
      "Floating solar panel washing cart and thermal-inspection walkways",
    ],
    selectionGuide: [
      "Select 1.0 m–1.5 m walkway width (single-layer 350 kg/m²) for pedestrian inspection and light cable routing.",
      "Specify 2.0 m width or double-layer (700 kg/m²) where motorized panel-washing carts or spare-module trolleys operate.",
      "Pair with 316L elastic mooring interfaces or sliding pile guides for reservoirs with >2 m seasonal drawdown.",
    ],
    specifications: [
      { label: "Module Dimensions", value: "500 × 500 × 400 mm / 1000 × 500 × 400 mm" },
      { label: "Buoyancy Capacity", value: "350+ kg/m² (single), 700 kg/m² (double)" },
      { label: "Material Grade", value: "UV15 Food & Marine-Grade Virgin HMWHDPE" },
      { label: "Deck Slip Resistance", value: "Molded anti-slip tread (Wet COF ≥ 0.65)" },
      { label: "Connection System", value: "Wave-resistant high-shear locking pins + 316L bolts" },
      { label: "Mooring Hardware", value: "316L Stainless Steel anchor lugs & pile guides" },
      { label: "Operating Temperature", value: "-40°C to +80°C" },
      { label: "Design Safety Factor", value: "4:1 (static & dynamic O&M loading)" },
    ],
    images: ["/images/products/fpv-walkway-1.webp", "/images/products/fpv-walkway-2.webp"],
    imageAlts: [
      "Modular UV15 HMWHDPE floating solar FPV O&M walkway installed across a utility water reservoir",
      "Close-up of interlocking floating solar HDPE walkway modules with anti-slip surface and connection lugs",
    ],
    relatedProducts: [
      "fpv-inverter-transformer-platform-fp1200",
      "solar-pv-floater",
      "mooring-cleat-set",
    ],
    faqs: [
      {
        question: "Is the FW-500 HMWHDPE material safe for potable water reservoirs?",
        answer:
          "Yes. FW-500 modules are blow-molded from virgin food and marine-grade HMWHDPE resin stabilized with UV15 additives and zero heavy-metal pigments. Batch material certificates and RoHS/REACH test documentation can be supplied for reservoir permitting.",
      },
      {
        question: "How does the walkway handle wind waves and reservoir drawdown?",
        answer:
          "Each four-corner lug junction uses wave-resistant interlocking pins that allow controlled angular articulation rather than rigid bending stress. Combined with 316L stainless anchor brackets and elastic mooring lines, the walkway tracks multi-meter seasonal water-level changes smoothly.",
      },
      {
        question: "Can DC/AC cable trays be integrated directly on the walkway?",
        answer:
          "Yes. Recessed side channels and optional covered cable troughs keep DC string cabling physically separated from crew footsteps while maintaining clear visual inspection access.",
      },
    ],
    seoKeywords: [
      "floating solar FPV O&M walkway",
      "HDPE floating solar maintenance catwalk",
      "UV15 HMWHDPE reservoir walkway",
      "316L FPV mooring pontoon",
    ],
    featured: true,
    order: 1,
    localized: {
      es: {
        name: "Pasarela Flotante Modular FPV O&M FW-500",
        shortDescription:
          "Pasarela O&M solar flotante en HMWHDPE UV15 grado alimentario/marino con 350+ kg/m² de flotabilidad, cubierta antideslizante y fondeo 316L.",
        description:
          "Diseñada para plantas fotovoltaicas flotantes (FPV) sobre embalses, la pasarela FW-500 combina bloques de HMWHDPE virgen UV15 grado alimentario y marino con 350+ kg/m² de flotabilidad monocapa (700 kg/m² doble capa), textura antideslizante, canalización de cableado DC/AC, pines flexibles anti-oleaje y herrajes de fondeo en acero 316L.",
        imageAlts: [
          "Pasarela modular flotante HMWHDPE UV15 para mantenimiento de planta solar FPV sobre embalse",
          "Detalle de módulos flotantes HDPE interconectados con superficie antideslizante y orejetas de unión",
        ],
        features: [
          "HMWHDPE virgen UV15 grado alimentario y marino apto para embalses de agua",
          "Flotabilidad de 350+ kg/m² en capa simple y 700 kg/m² en configuración doble capa",
          "Relieve moldeado antideslizante de alta tracción (COF húmedo ≥ 0,65) con drenaje rápido",
          "Pines de conexión resistentes al oleaje que absorben el cabeceo sin fatiga estructural",
          "Corredor integrado para conducción de cables DC/AC separado del paso técnico",
          "Herrajes de fondeo, guías de pilotes y pernos laterales en acero inoxidable 316L",
        ],
        applications: [
          "Pasarelas principales y perimetrales O&M en centrales solares flotantes (FPV)",
          "Puentes flotantes de acceso técnico y cableado entre islas PV y orilla",
          "Corredores de mantenimiento en embalses hidroeléctricos y de riego",
          "Accesos para carros de limpieza e inspección termográfica de paneles",
        ],
        selectionGuide: [
          "Elija ancho de 1,0 a 1,5 m (monocapa 350 kg/m²) para inspección peatonal y rutas de cableado.",
          "Especifique 2,0 m o doble capa (700 kg/m²) cuando circulen carros motorizados de lavado o repuestos.",
          "Combine con anclajes elásticos 316L o guías de pilotes si el embalse supera 2 m de variación de cota.",
        ],
        faqs: [
          {
            question: "¿El HMWHDPE del modelo FW-500 es apto para embalses de agua potable?",
            answer:
              "Sí. Los módulos FW-500 se fabrican con resina HMWHDPE virgen grado alimentario y marino estabilizada con UV15 y libre de metales pesados, con documentación de lote y conformidad RoHS/REACH bajo solicitud.",
          },
          {
            question: "¿Cómo absorbe la pasarela el oleaje y las variaciones de nivel del embalse?",
            answer:
              "Las uniones de cuatro esquinas con pines flexibles permiten articulación controlada frente al oleaje, mientras que los soportes 316L con líneas elásticas compensan variaciones estacionales de varios metros.",
          },
        ],
      },
      fr: {
        name: "Passerelle Flottante Modulaire FPV O&M FW-500",
        shortDescription:
          "Passerelle O&M solaire flottant en HMWHDPE UV15 qualité marine/alimentaire, 350+ kg/m² de flottabilité, pont antidérapant et ancrage 316L.",
        description:
          "Conçue pour les centrales photovoltaïques flottantes (FPV) sur réservoirs, la passerelle FW-500 associe des blocs HMWHDPE vierge UV15 qualité alimentaire et marine à 350+ kg/m² de flottabilité simple couche (700 kg/m² double couche), une surface antidérapante drainante, des goulottes câbles DC/AC, des axes souples anti-vagues et un accastillage inox 316L.",
        imageAlts: [
          "Passerelle flottante modulaire HMWHDPE UV15 pour exploitation et maintenance d'une centrale solaire FPV",
          "Vue rapprochée de modules flottants PEHD assemblés avec relief antidérapant et oreilles de verrouillage",
        ],
        features: [
          "HMWHDPE vierge UV15 qualité alimentaire et marine adapté aux réservoirs d'eau",
          "Flottabilité 350+ kg/m² en simple couche et 700 kg/m² en double couche",
          "Surface antidérapante moulée haute adhérence (COF humide ≥ 0,65) à drainage rapide",
          "Axes d'assemblage anti-houle absorbant le clapot sans fissuration par fatigue",
          "Cheminement câbles DC/AC intégré et séparé de la circulation des techniciens",
          "Pattes d'ancrage, guides sur pieux et boulonnerie latérale en acier inoxydable 316L",
        ],
        applications: [
          "Passerelles O&M principales et périphériques de centrales solaires flottantes",
          "Ponts flottants d'accès technique et de câblage entre îlots PV et berge",
          "Couloirs de maintenance sur réservoirs hydroélectriques et bassins d'irrigation",
          "Circulation de chariots de lavage et d'inspection thermographique des panneaux",
        ],
        selectionGuide: [
          "Retenez une largeur de 1,0 à 1,5 m (simple couche 350 kg/m²) pour les rondes piétonnes et le câblage.",
          "Privilégiez 2,0 m ou une double couche (700 kg/m²) pour le passage de chariots de nettoyage motorisés.",
          "Associez des lignes d'ancrage élastiques 316L ou guides sur pieux au-delà de 2 m de marnage.",
        ],
        faqs: [
          {
            question: "Le matériau HMWHDPE du FW-500 convient-il aux réservoirs d'eau potable\u202f?",
            answer:
              "Oui. Les modules FW-500 sont soufflés en résine HMWHDPE vierge qualité alimentaire et marine stabilisée UV15 sans pigments lourds, avec certificats matière RoHS/REACH fournis par lot sur demande.",
          },
          {
            question: "Comment la passerelle supporte-t-elle le clapot et le marnage saisonnier\u202f?",
            answer:
              "Les jonctions à quatre oreilles avec axes souples autorisent une articulation maîtrisée sous l'effet des vagues, tandis que les ancrages inox 316L accompagnent plusieurs mètres de variation de niveau.",
          },
        ],
      },
      de: {
        name: "Modularer FPV-O&M-Wartungssteg FW-500",
        shortDescription:
          "FPV-Solar-Wartungssteg aus UV15-HMWHDPE in Marine-/Speicherqualität mit 350+ kg/m² Auftrieb, Rutschhemmung und 316L-Verankerung.",
        description:
          "Der Wartungssteg FW-500 wurde speziell für schwimmende Photovoltaikanlagen (FPV) auf Speicherbecken entwickelt. UV15-stabilisierte HMWHDPE-Module in Trinkwasser- und Marinequalität liefern 350+ kg/m² einlagigen Auftrieb (700 kg/m² doppellagig), eine rutschfeste Nassprofilierung, integrierte DC/AC-Kabelkanäle, wellenfeste Verbindungsbolzen sowie 316L-Edelstahl-Verankerungsbeschläge.",
        imageAlts: [
          "Modularer UV15-HMWHDPE-Wartungssteg einer schwimmenden Solaranlage auf einem Speicherbecken",
          "Detailansicht verriegelter HDPE-Wartungsstegmodule mit rutschfester Lauffläche und Verbindungslaschen",
        ],
        features: [
          "UV15-stabilisiertes HMWHDPE-Neugranulat in Marine- und Trinkwasserspeicher-Qualität",
          "350+ kg/m² einlagiger Auftrieb bzw. 700 kg/m² doppellagig für schwere O&M-Wagen",
          "Eingeformtes Rauten- und Radialprofil (Nass-COF ≥ 0,65) mit schneller Wasserableitung",
          "Wellenfeste, flexible Verbindungsbolzen dämpfen Seegang ohne starre Ermüdungsbrüche",
          "Integrierte DC/AC-Kabeltrasse räumlich getrennt vom Wartungsgang",
          "Verankerungsbeschläge, Pfahlführungen und Seitenschrauben aus Edelstahl 316L",
        ],
        applications: [
          "Haupt- und Randwartungsstege in gewerblichen Floating-Solar-Anlagen (FPV)",
          "Schwimmende Techniker- und Kabelbrücken zwischen PV-Feldern und Uferstation",
          "Inspektionskorridore auf Wasserkraft-, Bewässerungs- und Speicherbecken",
          "Zugangswege für Modulreinigungswagen und Thermografie-Inspektionen",
        ],
        selectionGuide: [
          "Wählen Sie 1,0–1,5 m Stegbreite (einlagig 350 kg/m²) für Begehungen und String-Kabelführung.",
          "Planen Sie 2,0 m Breite oder doppellagige Bauweise (700 kg/m²) für motorisierte Reinigungswagen ein.",
          "Nutzen Sie elastische 316L-Verankerungen oder Pfahlführungen bei Wasserstandsschwankungen über 2 m.",
        ],
        faqs: [
          {
            question: "Ist das HMWHDPE des FW-500 für Trinkwasserspeicher geeignet?",
            answer:
              "Ja. Die Module werden aus schwermetallfreiem, UV15-stabilisiertem HMWHDPE-Neugranulat gefertigt; chargenbezogene Materialnachweise und RoHS/REACH-Dokumentationen stellen wir projektbezogen bereit.",
          },
          {
            question: "Wie reagiert der Wartungssteg auf Wellengang und Pegelschwankungen?",
            answer:
              "Die Vier-Eck-Verbindung mit schubfesten Steckbolzen ermöglicht eine kontrollierte Gelenkbewegung bei Wellengang. In Kombination mit 316L-Ankerbeschlägen gleicht der Steg mehrstufige Pegelwechsel aus.",
          },
        ],
      },
    },
  },
  {
    id: "workboat-berthing-dock-wb700",
    name: "Commercial Workboat Floating Dock WB-700",
    slug: "workboat-berthing-dock-wb700",
    categoryId: "industrial-platforms",
    blueOcean: true,
    description:
      "Built for commercial harbor authorities, aquaculture operators, hydrographic survey teams, and coastal patrol craft, the WB-700 modular floating dock pairs double-layer UV15 HMWHDPE blocks (up to 700 kg/m² reserve buoyancy) with continuous heavy-impact fenders, wave-resistant high-shear locking pins, and cast 316L stainless steel 50 kN mooring cleats.",
    shortDescription:
      "Heavy-duty double-layer HMWHDPE workboat floating dock rated to 700 kg/m² with rub-rail fenders, wave pins, and 316L 50 kN cleats.",
    features: [
      "Double-layer UV15 HMWHDPE configuration delivering 700 kg/m² reserve buoyancy",
      "Continuous EPDM/HDPE perimeter rub-rail fenders protect aluminum and steel workboat hulls",
      "Wave-resistant high-shear interlocking pin assembly with 316L side-tie bolts",
      "Cast 316L marine stainless steel mooring cleats (50 kN rated breaking load)",
      "Anti-slip grooved deck surface engineered for wet boots, fuel drums, and gear transfer",
      "Zero timber rot, zero steel pontoon hull rust, rapid damaged-block swap on water",
    ],
    applications: [
      "Commercial workboat, tug-tender, and pilot-launch berthing piers",
      "Port authority, coast guard, and hydrographic survey vessel docks",
      "Offshore wind and FPV O&M crew transfer boat landing stages",
      "Commercial aquaculture harvest and service vessel berthing",
    ],
    selectionGuide: [
      "Specify 2.5 m–3.0 m dock width in double-layer WB-700 profile for daily berthing of 6 m–14 m aluminum workboats.",
      "Space 316L 50 kN mooring cleats every 3.0 m–4.0 m along the berthing edge with continuous EPDM fender strips.",
      "Integrate an AG-400 self-adjusting aluminum gangway where tidal range exceeds 1.0 m.",
    ],
    specifications: [
      { label: "Module Architecture", value: "Double-layer 500 × 500 × 400 mm reinforced HMWHDPE" },
      { label: "Buoyancy Capacity", value: "700 kg/m² (double-layer), 350 kg/m² (single)" },
      { label: "Freeboard", value: "700–800 mm unloaded (double-layer configuration)" },
      { label: "Material Grade", value: "UV15 Marine-Grade Virgin HMWHDPE" },
      { label: "Mooring Cleats", value: "316L Stainless Steel, 50 kN rated load" },
      { label: "Fender Protection", value: "Continuous EPDM / HDPE impact rub-rails" },
      { label: "Joint Connectors", value: "High-shear locking pins + M12 316L side bolts" },
      { label: "Operating Temperature", value: "-40°C to +80°C" },
    ],
    images: ["/images/products/workboat-dock-1.webp", "/images/products/workboat-dock-2.webp"],
    imageAlts: [
      "Commercial workboat moored alongside a heavy-duty modular HDPE floating dock in harbor waters",
      "Double-layer modular HDPE floating dock berthing finger configured for commercial vessels",
    ],
    relatedProducts: [
      "heavy-duty-pontoon-100",
      "aluminum-gangway",
      "mooring-cleat-set",
    ],
    faqs: [
      {
        question: "What vessel sizes can berth safely at the WB-700 workboat dock?",
        answer:
          "In double-layer configuration with 316L pile guides or chain mooring, the WB-700 routinely accommodates commercial utility boats, RIBs, and aluminum survey or patrol vessels up to 14–16 meters, subject to site wave and wind load verification.",
      },
      {
        question: "How does a modular HDPE dock compare to steel or concrete pontoons for workboats?",
        answer:
          "HMWHDPE blocks cannot corrode, delaminate, or sink from hull punctures. If a single perimeter cube is ever damaged by a heavy hull impact, crews can swap that individual block on-site in under 30 minutes without dry-docking the pier.",
      },
    ],
    seoKeywords: [
      "commercial workboat floating dock",
      "heavy duty HDPE utility boat pier",
      "double layer modular pontoon 700 kg/m2",
      "316L stainless steel workboat mooring dock",
    ],
    featured: true,
    order: 2,
    localized: {
      es: {
        name: "Muelle Flotante para Embarcaciones de Trabajo WB-700",
        shortDescription:
          "Muelle modular HMWHDPE de doble capa hasta 700 kg/m² con defensas perimetrales, pines de alto cortante y cornamusas 316L de 50 kN.",
        description:
          "Pensado para autoridades portuarias, acuicultura, batimetría y lanchas de servicio, el muelle flotante WB-700 combina bloques HMWHDPE UV15 en doble capa (700 kg/m² de flotabilidad) con defensas continuas contra impactos, pines resistentes al oleaje y cornamusas de acero inoxidable 316L de 50 kN.",
        imageAlts: [
          "Embarcación de trabajo comercial atracada en un muelle flotante modular de HDPE en puerto",
          "Muelle flotante modular HDPE de doble capa configurado para el atraque de barcos de servicio",
        ],
        features: [
          "Configuración HMWHDPE UV15 en doble capa con 700 kg/m² de reserva de flotabilidad",
          "Defensas perimetrales continuas de EPDM/HDPE para proteger cascos de aluminio y acero",
          "Pines de unión de alto cortante resistentes al oleaje y pernos laterales en acero 316L",
          "Cornamusas fundidas en acero inoxidable marino 316L con carga de rotura de 50 kN",
          "Cubierta antideslizante ranurada para botas húmedas y traslado de equipos portuarios",
          "Sin corrosión de acero ni pudrición de madera; sustitución rápida de bloques en agua",
        ],
        applications: [
          "Atraque de embarcaciones de trabajo, lanchas de práctico y servicio portuario",
          "Muelles para patrulleras, vigilancia costera y barcos de levantamiento hidrográfico",
          "Embarcaderos para cuadrillas O&M de parques eólicos y solares flotantes",
          "Plataformas de descarga y servicio en granjas de acuicultura comercial",
        ],
        selectionGuide: [
          "Especifique un ancho de 2,5 a 3,0 m en doble capa WB-700 para embarcaciones de trabajo de 6 a 14 m.",
          "Distribuya cornamusas 316L de 50 kN cada 3,0–4,0 m con defensa continua de EPDM.",
          "Incorpore pasarela articulada de aluminio AG-400 cuando la carrera de marea supere 1,0 m.",
        ],
        faqs: [
          {
            question: "¿Qué esloras de embarcación pueden atracar en el muelle WB-700?",
            answer:
              "En configuración doble capa con guías de pilotes o fondeo por cadena 316L, el WB-700 admite embarcaciones de servicio, semirrígidas y lanchas de aluminio de hasta 14–16 metros según el oleaje del emplazamiento.",
          },
          {
            question: "¿Qué ventaja ofrece frente a pontones de acero u hormigón?",
            answer:
              "Los bloques HMWHDPE no se corroen ni se hunden por perforación. Ante un impacto severo, un único cubo perimetral se reemplaza in situ en menos de 30 minutos sin varar el muelle.",
          },
        ],
      },
      fr: {
        name: "Quai Flottant pour Bateaux de Travail WB-700",
        shortDescription:
          "Quai modulaire HMWHDPE double couche jusqu'à 700 kg/m² avec défenses d'impact, axes anti-houle et taquets inox 316L de 50 kN.",
        description:
          "Conçu pour les autorités portuaires, l'aquaculture, l'hydrographie et les vedettes de service, le quai flottant WB-700 associe des blocs HMWHDPE UV15 en double couche (700 kg/m² de flottabilité) à des défenses périphériques continues, des axes anti-houle à haut cisaillement et des taquets en inox 316L de 50 kN.",
        imageAlts: [
          "Bateau de travail commercial amarré le long d'un quai flottant modulaire en PEHD dans un port",
          "Appontement modulaire PEHD double couche équipé pour l'accostage de navires de servitude",
        ],
        features: [
          "Architecture HMWHDPE UV15 double couche offrant 700 kg/m² de réserve de flottabilité",
          "Défenses continues EPDM/PEHD protégeant les coques aluminium et acier des navires",
          "Axes de verrouillage anti-vagues à haut cisaillement et boulons latéraux inox 316L",
          "Taquets d'amarrage en acier inoxydable marin 316L calibrés à 50 kN",
          "Pont antidérapant rainuré adapté aux bottes mouillées et au transfert de matériel",
          "Aucune corrosion ni pourrissement, remplacement individuel d'un bloc directement sur l'eau",
        ],
        applications: [
          "Postes d'accostage pour vedettes de servitude, pilotines et bateaux de travail",
          "Quais portuaires pour patrouilleurs et navires de levé hydrographique",
          "Embarcadères d'équipes O&M pour parcs solaires flottants et chantiers côtiers",
          "Accostage des navires d'exploitation et de récolte en aquaculture commerciale",
        ],
        selectionGuide: [
          "Prévoyez une largeur de 2,5 à 3,0 m en double couche WB-700 pour les bateaux de travail de 6 à 14 m.",
          "Implantez des taquets 316L de 50 kN tous les 3,0 à 4,0 m avec défense continue EPDM.",
          "Ajoutez une passerelle aluminium auto-articulée AG-400 au-delà de 1,0 m de marnage.",
        ],
        faqs: [
          {
            question: "Quelles tailles de navires peuvent accoster au quai WB-700\u202f?",
            answer:
              "En double couche avec guides sur pieux ou lignes d'ancrage 316L, le WB-700 accueille couramment des bateaux de servitude, semi-rigides et vedettes aluminium jusqu'à 14–16 mètres selon la houle du site.",
          },
          {
            question: "Quel est l'avantage par rapport aux pontons en acier ou en béton\u202f?",
            answer:
              "Les blocs HMWHDPE ne rouillent pas et restent insubmersibles. En cas de choc majeur, un cube périphérique se remplace sur place en moins de 30 minutes sans mettre le quai à sec.",
          },
        ],
      },
      de: {
        name: "Gewerblicher Arbeitsboot-Schwimmsteg WB-700",
        shortDescription:
          "Doppellagiger HMWHDPE-Arbeitsboot-Anleger bis 700 kg/m² mit Rammschutzfendern, Wellenbolzen und 316L-Klampen (50 kN).",
        description:
          "Entwickelt für Hafenbetriebe, Aquakultur, Vermessungsteams und Behördenboote kombiniert der modulare Schwimmsteg WB-700 doppellagige UV15-HMWHDPE-Module (bis 700 kg/m² Auftrieb) mit umlaufenden Fendern, schubfesten Wellenbolzen und gegossenen 316L-Edelstahl-Klampen (50 kN).",
        imageAlts: [
          "Gewerbliches Arbeitsboot vertäut an einem doppellagigen HDPE-Schwimmsteg im Hafenbecken",
          "Doppellagiger modularer HDPE-Anleger ausgerüstet für das Anlegen von Betriebsfahrzeugen",
        ],
        features: [
          "Doppellagige UV15-HMWHDPE-Bauweise mit 700 kg/m² Auftriebsreserve",
          "Umlaufende EPDM/HDPE-Rammschutzfender schonen Aluminium- und Stahlrümpfe",
          "Wellenfeste, hochfeste Verbindungsbolzen mit M12-Seitenschrauben aus Edelstahl 316L",
          "Gegossene Marine-Festmacherklampen aus 316L-Edelstahl (50 kN Bruchlast)",
          "Rutschhemmend profiliertes Deck für nasses Schuhwerk und Materialumschlag",
          "Kein Korrosions- oder Fäulnisrisiko; schneller Einzelelement-Tausch direkt auf dem Wasser",
        ],
        applications: [
          "Liegeplätze für Arbeitsboote, Hafenbarkassen und Lotsen-Zubringer",
          "Anleger für Behörden-, Kontroll- und Vermessungsboote",
          "Crew-Transfer-Stege für Floating-Solar- und Wasserbau-Einsatzteams",
          "Gewerbliche Betriebsanleger in Aquakultur- und Fischereibetrieben",
        ],
        selectionGuide: [
          "Wählen Sie 2,5–3,0 m Stegbreite im doppellagigen WB-700-Profil für 6–14 m Aluminium-Arbeitsboote.",
          "Setzen Sie 50-kN-Klampen aus 316L im Abstand von 3,0–4,0 m entlang der Fenderkante.",
          "Kombinieren Sie eine selbstanpassende Aluminium-Gangway AG-400 ab 1,0 m Tidenhub.",
        ],
        faqs: [
          {
            question: "Für welche Bootsgrößen ist der Arbeitsboot-Steg WB-700 ausgelegt?",
            answer:
              "In doppellagiger Ausführung mit 316L-Pfahlführungen oder Kettenverankerung nimmt der WB-700 Arbeitsboote, RIBs und Aluminium-Kontrollboote bis 14–16 Meter Länge auf (abhängig von den Wellenlasten vor Ort).",
          },
          {
            question: "Welche Vorteile bietet HDPE gegenüber Stahl- oder Betonpontons?",
            answer:
              "HMWHDPE-Blöcke korrodieren nicht und können nicht durch Rumpfkorrosion vollaufen. Bei einem schweren Anfahrschaden lässt sich ein einzelnes Randmodul in unter 30 Minuten direkt im Wasser tauschen.",
          },
        ],
      },
    },
  },
  {
    id: "fpv-inverter-transformer-platform-fp1200",
    name: "FPV Inverter & Cable-Routing Deck FP-1200",
    slug: "fpv-inverter-transformer-platform-fp1200",
    categoryId: "floating-solar",
    blueOcean: true,
    description:
      "Engineered for central/string solar inverters, combiner boxes, weather monitoring stations, and floating O&M tool hubs on utility reservoirs. The FP-1200 platform delivers 1,000 kg/m² reserve buoyancy from thick-walled UV15 food/marine HMWHDPE pontoons paired with 316L stainless mounting sub-frames, recessed cable-bridge trays, and four-side elastic mooring lugs.",
    shortDescription:
      "1,000 kg/m² reserve-buoyancy UV15 HMWHDPE floating deck for FPV string inverters, combiner skids, and cable routing with 316L rails.",
    features: [
      "1,000 kg/m² reserve buoyancy with 4:1 design safety factor for electrical skids",
      "Virgin UV15 food & marine-grade HMWHDPE with reinforced 8 mm blow-molded walls",
      "Integrated cable-bridge channels elevate DC/AC conduits cleanly above splash zone",
      "316L marine stainless steel mounting rails, anchor plates, and fastener kits",
      "Direct modular interlock with FW-500 O&M walkways for continuous technician access",
      "Anti-slip perimeter maintenance walkway with optional safety handrail stanchions",
    ],
    applications: [
      "Floating string-inverter and DC combiner box service platforms",
      "Utility reservoir floating weather-station and SCADA telemetry decks",
      "Floating pump-skid and fire-water intake platforms at FPV sites",
      "Junction hubs linking multiple floating PV arrays to shore cable bridges",
    ],
    selectionGuide: [
      "Size deck footprint so static inverter/skid mass utilizes <= 35% of gross buoyancy to maintain >= 280 mm dry freeboard.",
      "Route heavy DC/AC cables across central double-reinforced rows to preserve even trim.",
      "Specify four-corner catenary or elastic mooring lines sized for peak 3-second wind gust drag on equipment cabinets.",
    ],
    specifications: [
      { label: "Module Dimensions", value: "1000 × 1000 × 500 mm reinforced HMWHDPE" },
      { label: "Buoyancy Capacity", value: "1,000 kg/m² (single), 2,000 kg/m² (double)" },
      { label: "Wall Thickness", value: "8 mm reinforced double-ribbed HMWHDPE" },
      { label: "Material Grade", value: "UV15 Food & Marine-Grade Virgin HMWHDPE" },
      { label: "Mounting Sub-Frame", value: "316L Stainless Steel / 6061-T6 Marine Aluminum" },
      { label: "Anchoring Hardware", value: "316L heavy-duty anchor lugs & mooring shackles" },
      { label: "Design Safety Factor", value: "4:1" },
      { label: "Operating Temperature", value: "-40°C to +80°C" },
    ],
    images: ["/images/products/fpv-inverter-1.webp", "/images/products/sp2000-1.webp"],
    imageAlts: [
      "High-buoyancy modular HDPE pontoon platform supporting floating solar power equipment on a reservoir",
      "Utility-scale floating solar photovoltaic array connected to modular HDPE service walkways",
    ],
    relatedProducts: ["fpv-om-walkway-fw500", "solar-pv-floater", "heavy-duty-pontoon-100"],
    faqs: [
      {
        question: "How is stability maintained under off-center inverter cabinet loads?",
        answer:
          "We calculate metacentric height and trim angle based on your exact inverter weight distribution and wind sail area, adjusting perimeter freeboard modules so tilt stays within electrical manufacturer limits.",
      },
      {
        question: "Does the FP-1200 connect directly to FW-500 O&M walkways?",
        answer:
          "Yes. Transition adapter brackets and 316L pin assemblies join FP-1200 equipment decks smoothly to FW-500 walkways so technicians can roll tool carts directly onto the inverter platform.",
      },
    ],
    seoKeywords: [
      "floating solar inverter pontoon platform",
      "FPV combiner box floating deck HDPE",
      "1000 kg/m2 modular HDPE service platform",
      "reservoir FPV electrical floating skid",
    ],
    featured: true,
    order: 3,
    localized: {
      es: {
        name: "Plataforma Flotante para Inversores FPV FP-1200",
        shortDescription:
          "Plataforma HMWHDPE UV15 de 1000 kg/m² de flotabilidad para inversores solares, cajas combinadoras y puentes de cableado con rieles 316L.",
        description:
          "Diseñada para inversores de string o centrales, cajas combinadoras y estaciones meteorológicas en embalses FPV. La plataforma FP-1200 proporciona 1000 kg/m² de flotabilidad con paredes reforzadas de HMWHDPE UV15, subestructura en acero inoxidable 316L, puentes de cableado y anclajes en las cuatro esquinas.",
        imageAlts: [
          "Plataforma pontón modular de HDPE de alta flotabilidad para equipos eléctricos de solar flotante",
          "Planta solar fotovoltaica flotante en embalse conectada a pasarelas de servicio de HDPE",
        ],
        features: [
          "1000 kg/m² de reserva de flotabilidad con factor de seguridad 4:1 para equipos eléctricos",
          "HMWHDPE virgen UV15 grado alimentario y marino con pared reforzada de 8 mm",
          "Canales elevados para cableado DC/AC fuera de la zona de salpicaduras",
          "Rieles de montaje, placas de anclaje y tornillería en acero inoxidable marino 316L",
          "Conexión modular directa con pasarelas O&M FW-500 para tránsito continuo de técnicos",
          "Pasillo perimetral antideslizante con opción de barandillas de seguridad",
        ],
        applications: [
          "Plataformas flotantes para inversores de string y cajas combinadoras DC",
          "Estaciones flotantes de telemetría SCADA y meteorología en embalses",
          "Plataformas de bombas y tomas contra incendios en plantas FPV",
          "Nodos de unión entre islas fotovoltaicas y puentes de cableado a orilla",
        ],
        selectionGuide: [
          "Dimensione la plataforma para que el peso del inversor use ≤ 35% de la flotabilidad bruta y mantenga francobordo seco ≥ 280 mm.",
          "Distribuya los cables pesados por las filas centrales reforzadas para conservar el asiento horizontal.",
          "Especifique fondeo en cuatro esquinas calculado según el área expuesta al viento de los armarios.",
        ],
        faqs: [
          {
            question: "¿Cómo se controla la estabilidad con cargas descentradas de inversores?",
            answer:
              "Calculamos la altura metacéntrica y el ángulo de escora según la distribución de peso del equipo y el área de viento, añadiendo módulos perimetrales para mantener la inclinación dentro de las especificaciones.",
          },
        ],
      },
      fr: {
        name: "Plateforme Flottante Onduleurs FPV FP-1200",
        shortDescription:
          "Plateforme HMWHDPE UV15 de 1 000 kg/m² pour onduleurs solaires, boîtes de jonction et chemins de câbles avec rails inox 316L.",
        description:
          "Conçue pour les onduleurs de chaîne ou centraux, boîtes de jonction et stations météo sur réservoirs FPV, la plateforme FP-1200 offre 1 000 kg/m² de flottabilité en HMWHDPE UV15 à parois renforcées, associée à des rails inox 316L, des ponts de câbles et des ancrages périphériques.",
        imageAlts: [
          "Plateforme ponton modulaire en PEHD haute flottabilité pour équipements photovoltaïques flottants",
          "Centrale solaire photovoltaïque flottante reliée à des passerelles techniques en PEHD",
        ],
        features: [
          "1 000 kg/m² de réserve de flottabilité avec coefficient de sécurité 4:1",
          "HMWHDPE vierge UV15 qualité alimentaire et marine à paroi renforcée de 8 mm",
          "Chemins de câbles rehaussés maintenant les liaisons DC/AC hors éclaboussures",
          "Rails de fixation, platines d'ancrage et visserie en acier inoxydable marin 316L",
          "Liaison directe avec les passerelles O&M FW-500 pour la circulation des techniciens",
          "Coursive périphérique antidérapante avec garde-corps en option",
        ],
        applications: [
          "Plateformes flottantes pour onduleurs string et coffrets de jonction DC",
          "Stations flottantes météo et télémétrie SCADA sur bassins industriels",
          "Plateformes de pompage et d'aspiration sur sites photovoltaïques flottants",
          "Nœuds de raccordement entre champs PV flottants et ponts câbles vers la berge",
        ],
        selectionGuide: [
          "Dimensionnez le pont afin que la masse statique reste ≤ 35 % de la flottabilité brute (franc-bord ≥ 280 mm).",
          "Acheminez les faisceaux lourds sur les rangées centrales renforcées pour conserver une assiette plane.",
          "Prévoyez un ancrage aux quatre coins calculé selon la prise au vent des armoires électriques.",
        ],
        faqs: [
          {
            question: "Comment la stabilité est-elle assurée sous des charges électriques excentrées\u202f?",
            answer:
              "Nous vérifions la hauteur métacentrique et l'assiette selon la répartition réelle des masses et la prise au vent afin de rester dans les tolérances du fabricant d'onduleurs.",
          },
        ],
      },
      de: {
        name: "FPV-Wechselrichter- & Kabelplattform FP-1200",
        shortDescription:
          "1.000 kg/m² UV15-HMWHDPE-Schwimmplattform für FPV-Wechselrichter, Anschlusskästen und Kabeltrassen mit 316L-Montageschienen.",
        description:
          "Entwickelt für Strang- und Zentralwechselrichter, Generatoranschlusskästen und Wetterstationen auf Speicherbecken. Die Plattform FP-1200 bietet 1.000 kg/m² Auftriebsreserve aus dickwandigem UV15-HMWHDPE, kombiniert mit 316L-Edelstahl-Montageschienen, Kabelbrücken und Vier-Eck-Ankerösen.",
        imageAlts: [
          "Modulare HDPE-Schwimmplattform mit hohem Auftrieb für Wechselrichtertechnik auf einem Solarbecken",
          "Schwimmende Photovoltaikanlage verbunden mit modularen HDPE-Wartungsstegen",
        ],
        features: [
          "1.000 kg/m² Auftriebsreserve mit 4:1 Sicherheitsfaktor für elektrische Skids",
          "UV15-HMWHDPE-Neuware in Marine-/Speicherqualität mit verstärkter 8-mm-Wandstärke",
          "Integrierte Kabelbrücken führen DC/AC-Leitungen sicher oberhalb der Spritzwasserzone",
          "Montageschienen, Ankerplatten und Verbindungsmittel aus Edelstahl 316L",
          "Direkte modulare Anbindung an FW-500 O&M-Wartungsstege für durchgängigen Zugang",
          "Rutschfester umlaufender Wartungsgang mit optionalem Sicherheitsgeländer",
        ],
        applications: [
          "Schwimmende Plattformen für Strangwechselrichter und DC-Generatoranschlusskästen",
          "SCADA-Telemetrie- und Wetterstationsplattformen auf Speicherbecken",
          "Schwimmende Pumpen- und Löschwasser-Ansaugdecks in FPV-Parks",
          "Verteilerknoten zwischen PV-Inseln und Ufer-Kabelbrücken",
        ],
        selectionGuide: [
          "Dimensionieren Sie das Deck so, dass die Eigenlast ≤ 35 % des Bruttoauftriebs nutzt (Freibord ≥ 280 mm).",
          "Führen Sie schwere DC/AC-Kabelbündel mittig über doppelt verstärkte Modulreihen.",
          "Legen Sie die Vier-Eck-Verankerung auf die Spitzenwindlast der Schaltschränke aus.",
        ],
        faqs: [
          {
            question: "Wie wird die Schwimmstabilität bei außermittigen Wechselrichterlasten gewährleistet?",
            answer:
              "Wir berechnen metazentrische Höhe und Krängungswinkel anhand der exakten Gewichtsverteilung und Windangriffsfläche, sodass alle Neigungsgrenzen der Wechselrichterhersteller eingehalten werden.",
          },
        ],
      },
    },
  },
  {
    id: "standard-pontoon-50",
    name: "Standard Modular Pontoon Cube PP-5050",
    slug: "standard-modular-pontoon-pp5050",
    categoryId: "floating-docks",
    description:
      "The core modular block of our floating dock systems. The PP-5050 cube is blow-molded from UV15-stabilized virgin HMWHDPE to deliver 350 kg/m² single-layer buoyancy (700 kg/m² double-layer) with a 4:1 design safety factor, anti-slip surface texture, and four-corner interlocking lugs.",
    shortDescription:
      "Standard 500x500x400 mm UV15 virgin HMWHDPE pontoon cube delivering 350 kg/m² buoyancy and 4-corner interlocking assembly.",
    features: [
      "Virgin HMWHDPE resin with UV15 stabilization for long-term coastal and reservoir exposure",
      "350 kg/m² single-layer buoyancy, 700 kg/m² in double-layer configuration",
      "4-corner overlapping interlocking lug system for tool-minimal assembly",
      "Anti-slip textured deck surface for wet-foot traction",
      "Sealed hollow blow-molded body prevents water ingress or sinking",
      "Operating temperature range: -40°C to +80°C; 100% recyclable HDPE",
    ],
    applications: [
      "Yacht marinas and waterfront pedestrian piers",
      "Personal watercraft and small boat berthing docks",
      "Swimming platforms and recreational waterfront decks",
      "Temporary floating stages and event bridges",
    ],
    selectionGuide: [
      "Plan 4 cubes per square meter for single-layer pedestrian docks (350 kg/m²).",
      "Plan 8 cubes per square meter (stacked double-layer) for heavy-traffic or equipment zones.",
      "Order ~0.8 short connecting pins and ~0.6 side bolts per cube as standard hardware allowance.",
    ],
    specifications: [
      { label: "Dimensions", value: "500 × 500 × 400 mm" },
      { label: "Unit Weight", value: "7.0 – 7.5 kg per cube" },
      { label: "Buoyancy", value: "350 kg/m² (single layer), 700 kg/m² (double)" },
      { label: "Material", value: "100% Virgin HMWHDPE, UV15 Stabilized" },
      { label: "Color Options", value: "Marine Grey, Blue, Yellow / Custom RAL on MOQ" },
      { label: "Temperature Range", value: "-40°C to +80°C" },
      { label: "Safety Factor", value: "4:1" },
      { label: "Freeboard", value: "400 mm unloaded / ~200 mm at rated load" },
    ],
    images: [
      "/images/products/pp5050-1.webp",
      "/images/products/pp5050-2.webp",
      "/images/solutions/floating-dock.webp",
    ],
    imageAlts: [
      "Modular 500x500x400 mm UV15 HDPE floating pontoon cubes ready for dock assembly",
      "Interlocking HDPE pontoon dock cubes connected on water with anti-slip top pattern",
      "Long modular HDPE floating dock walkway extending across coastal waters",
    ],
    relatedProducts: ["fpv-om-walkway-fw500", "short-pin-connector", "side-bolt-kit"],
    faqs: [
      {
        question: "How many PP-5050 cubes are needed per square meter?",
        answer:
          "Each cube measures 0.5 m × 0.5 m (0.25 m²), so a single-layer dock uses 4 cubes per square meter (350 kg/m² buoyancy), and a double-layer dock uses 8 cubes per square meter (700 kg/m²).",
      },
      {
        question: "How are adjacent cubes locked together?",
        answer:
          "Four overlapping corner lugs meet at each junction and lock with a high-shear short pin inserted from above and rotated 45°. Perimeter rows receive side-tie bolts for lateral stability.",
      },
    ],
    seoKeywords: [
      "HDPE pontoon cube 50x50x40",
      "modular floating dock cube",
      "UV15 HMWHDPE pontoon",
      "plastic floating dock block",
    ],
    featured: true,
    order: 4,
    localized: {
      es: {
        name: "Cubo Pontón Modular HDPE PP-5050",
        shortDescription:
          "Cubo modular estándar de 500×500×400 mm en HMWHDPE virgen UV15 con 350 kg/m² de flotabilidad y unión en 4 esquinas.",
        description:
          "Bloque modular base para muelles flotantes. Fabricado por soplado en HMWHDPE virgen estabilizado UV15, el PP-5050 ofrece 350 kg/m² en monocapa (700 kg/m² en doble capa), superficie antideslizante y orejetas interconectables.",
      },
      fr: {
        name: "Cube Ponton Modulaire PEHD PP-5050",
        shortDescription:
          "Cube modulaire standard 500×500×400 mm en HMWHDPE vierge UV15 offrant 350 kg/m² de flottabilité et assemblage 4 coins.",
        description:
          "Élément modulaire de base pour appontements flottants. Soufflé en HMWHDPE vierge stabilisé UV15, le cube PP-5050 délivre 350 kg/m² en simple couche (700 kg/m² en double couche) avec surface antidérapante.",
      },
      de: {
        name: "HDPE-Standard-Pontonwürfel PP-5050",
        shortDescription:
          "Standard-Pontonmodul 500×500×400 mm aus UV15-HMWHDPE-Neuware mit 350 kg/m² Auftrieb und 4-Eck-Verriegelung.",
        description:
          "Der modulare Grundbaustein unserer Schwimmstegsysteme. Blasgeformt aus UV15-stabilisiertem HMWHDPE-Neugranulat liefert der PP-5050 einlagig 350 kg/m² Auftrieb (700 kg/m² doppellagig) mit rutschfester Deckstruktur.",
      },
    },
  },
  {
    id: "heavy-duty-pontoon-100",
    name: "Heavy-Duty Industrial Pontoon PP-1000",
    slug: "heavy-duty-industrial-pontoon-pp1000",
    categoryId: "industrial-platforms",
    description:
      "Engineered for high-load marine construction, pump barges, dredging support, and utility staging, the PP-1000 heavy-duty pontoon delivers 1,000 kg/m² buoyancy per 1 m² footprint with thick double-ribbed HMWHDPE walls and oversized connection lugs.",
    shortDescription:
      "Heavy-duty 1000x1000x500 mm reinforced HMWHDPE pontoon delivering 1,000 kg/m² buoyancy for industrial marine work platforms.",
    features: [
      "1,000 kg/m² single-layer buoyancy with 4:1 design safety factor",
      "8 mm reinforced blow-molded HMWHDPE walls with internal stiffening ribs",
      "Oversized connection lugs compatible with heavy-load pin and 316L bolt hardware",
      "Drainage-grooved anti-slip top surface for all-weather work crews",
      "Integrated cleat and fender mounting pockets",
    ],
    applications: [
      "Marine construction, piling, and dredging work platforms",
      "Floating pump skids and pipeline crossing floats",
      "Heavy utility access decks and coastal maintenance barges",
      "Commercial waterfront equipment staging",
    ],
    selectionGuide: [
      "Use PP-1000 when concentrated deck equipment exceeds standard 350 kg/m² cube ratings.",
      "Double-stacking achieves 2,000 kg/m² gross buoyancy for heavy marine plant.",
    ],
    specifications: [
      { label: "Dimensions", value: "1000 × 1000 × 500 mm" },
      { label: "Unit Weight", value: "28 kg per unit" },
      { label: "Buoyancy", value: "1,000 kg per m²" },
      { label: "Material", value: "Virgin HMWHDPE + UV15 Stabilizer" },
      { label: "Wall Thickness", value: "8 mm reinforced blow-molded" },
      { label: "Operating Temperature", value: "-40°C to +80°C" },
    ],
    images: ["/images/products/pp1000-1.webp", "/images/industries/marine-construction.webp"],
    imageAlts: [
      "Heavy-duty industrial modular HDPE floating pontoon platform on water",
      "Modular floating work platform supporting marine construction and utility operations",
    ],
    relatedProducts: ["workboat-berthing-dock-wb700", "fpv-inverter-transformer-platform-fp1200", "mooring-cleat-set"],
    faqs: [
      {
        question: "How does PP-1000 differ from standard PP-5050 cubes?",
        answer:
          "PP-1000 doubles module dimensions to 1000 × 1000 × 500 mm with 8 mm reinforced walls, delivering 1,000 kg/m² buoyancy versus 350 kg/m² for standard single-layer PP-5050 cubes.",
      },
    ],
    seoKeywords: ["heavy duty floating pontoon", "industrial HDPE work barge", "1000 kg/m2 pontoon platform"],
    featured: false,
    order: 5,
    localized: {
      es: {
        name: "Pontón Industrial Reforzado PP-1000",
        shortDescription:
          "Pontón reforzado de 1000×1000×500 mm en HMWHDPE con 1000 kg/m² de flotabilidad para plataformas marinas industriales.",
      },
      fr: {
        name: "Ponton Industriel Renforcé PP-1000",
        shortDescription:
          "Ponton renforcé 1000×1000×500 mm en HMWHDPE offrant 1 000 kg/m² de flottabilité pour plateformes maritimes lourdes.",
      },
      de: {
        name: "Schwerlast-Industrieponton PP-1000",
        shortDescription:
          "Verstärktes 1000×1000×500-mm-HMWHDPE-Pontonmodul mit 1.000 kg/m² Auftrieb für industrielle Wasserbauplattformen.",
      },
    },
  },
  {
    id: "jet-ski-drive-on",
    name: "Jet Ski Drive-On Dock System JD-300",
    slug: "jet-ski-drive-on-dock-jd300",
    categoryId: "floating-docks",
    description:
      "A dry-berthing modular drive-on dock for personal watercraft (PWC). The angled stern entry and smooth HDPE keel rollers guide jet skis cleanly out of the water without winches, protecting hull gelcoat from marine fouling and osmosis.",
    shortDescription:
      "Sloped drive-on HDPE jet ski dock with hull-safe rollers and 750 kg capacity for commercial rental fleets and marinas.",
    features: [
      "Sloped entry with integrated low-friction HDPE rollers—no electric winch required",
      "Self-centering V-channel fits major PWC hulls (Sea-Doo, Yamaha, Kawasaki)",
      "Elevates hull completely above water to prevent marine growth and osmosis",
      "Connects directly to PP-5050 walkways or adjacent JD-300 slips",
      "316L stainless steel roller axles and connection hardware for saltwater durability",
    ],
    applications: [
      "Resort and commercial PWC rental fleets",
      "Marina personal watercraft slips",
      "Rescue and patrol jet ski rapid-launch stations",
      "Private waterfront PWC storage",
    ],
    selectionGuide: [
      "Allow 1.8 m slip width per PWC plus 1.0 m boarding walkway along at least one side.",
      "Specify roller-assisted entry for 3-seater heavy PWC models up to 550 kg wet weight.",
    ],
    specifications: [
      { label: "Platform Size", value: "3000 × 1800 mm" },
      { label: "Buoyancy Capacity", value: "750 kg per unit" },
      { label: "Compatible PWC Weight", value: "Up to 550 kg" },
      { label: "Material", value: "UV15 HMWHDPE + 316L Stainless Fasteners" },
      { label: "Draft (Unloaded)", value: "150 mm" },
    ],
    images: ["/images/products/jd300-1.webp", "/images/solutions/jet-ski-dock.webp"],
    imageAlts: [
      "Drive-on HDPE jet ski floating dock platform with sloped entry and keel rollers",
      "Personal watercraft docked alongside a modular floating dock on open water",
    ],
    relatedProducts: ["standard-pontoon-50", "aluminum-gangway", "mooring-cleat-set"],
    faqs: [
      {
        question: "Can the JD-300 be installed permanently in saltwater marinas?",
        answer:
          "Yes. The UV15 HMWHDPE body and 316L stainless steel roller hardware are fully corrosion-resistant for permanent saltwater exposure.",
      },
    ],
    seoKeywords: ["jet ski drive on dock", "PWC HDPE floating dock", "drive on pontoon dock"],
    featured: false,
    order: 6,
    localized: {
      es: {
        name: "Plataforma Drive-On para Moto de Agua JD-300",
        shortDescription:
          "Plataforma flotante HDPE con rampa de acceso y rodillos de quilla (750 kg) para flotas de alquiler y marinas.",
      },
      fr: {
        name: "Ponton Drive-On pour Jet-Ski JD-300",
        shortDescription:
          "Plateforme flottante PEHD inclinée à rouleaux (750 kg) pour flottes de location, secours nautiques et marinas.",
      },
      de: {
        name: "Jet-Ski-Auffahrponton JD-300",
        shortDescription:
          "Auffahrbarer HDPE-Jet-Ski-Schwimmsteg mit Kielrollen und 750 kg Tragfähigkeit für Verleihflotten und Marinas.",
      },
    },
  },
  {
    id: "solar-pv-floater",
    name: "Solar PV Floating Array System SP-2000",
    slug: "floating-solar-pv-system-sp2000",
    categoryId: "floating-solar",
    description:
      "Modular HMWHDPE floating mounting platform engineered for utility-scale solar arrays on reservoirs, industrial ponds, and hydropower lakes. Features optimized 12° panel tilt, integrated O&M walkway connections, and corrosion-resistant aluminum/316L mounting hardware.",
    shortDescription:
      "Utility-scale UV15 HMWHDPE floating solar PV mounting floater with 12° tilt, integrated maintenance walkway links, and 316L hardware.",
    features: [
      "Supports dual large-format 72-cell / bifacial solar modules per floater bay",
      "Optimized 12° tilt balances energy yield and wind-uplift load reduction",
      "UV15 food & marine-grade virgin HMWHDPE suitable for water reservoirs",
      "Direct modular integration with FW-500 O&M walkways and FP-1200 inverter decks",
      "Corrosion-resistant 6063-T5 marine aluminum rails and 316L stainless fasteners",
    ],
    applications: [
      "Utility-scale reservoir floating solar farms",
      "Hydropower dam hybrid solar installations",
      "Industrial cooling and water-treatment ponds",
      "Agricultural irrigation reservoirs",
    ],
    selectionGuide: [
      "Combine SP-2000 panel bays with FW-500 O&M walkways every 4–6 rows for safe technician access.",
      "Provide bathymetry, wind rose, and maximum seasonal drawdown data for tailored mooring calculations.",
    ],
    specifications: [
      { label: "Module Capacity", value: "2× utility solar panels per floater bay" },
      { label: "Tilt Angle", value: "12° fixed (custom 5°–15° options)" },
      { label: "Material", value: "UV15 Virgin HMWHDPE + 6063-T5 Aluminum / 316L SS" },
      { label: "Wave Tolerance", value: "Up to 1.0–1.5 m significant wave height (site-dependent)" },
      { label: "Operating Temperature", value: "-40°C to +80°C" },
    ],
    images: ["/images/products/sp2000-1.webp", "/images/products/fpv-walkway-1.webp"],
    imageAlts: [
      "Utility-scale floating solar photovoltaic array mounted on modular HDPE floaters in a reservoir",
      "Floating solar O&M maintenance walkway integrated alongside photovoltaic array rows",
    ],
    relatedProducts: ["fpv-om-walkway-fw500", "fpv-inverter-transformer-platform-fp1200", "mooring-cleat-set"],
    faqs: [
      {
        question: "How is a floating solar array anchored against water-level fluctuations?",
        answer:
          "Arrays are anchored using bottom sinker blocks or bank anchors connected via galvanized/316L chains and elastic or catenary mooring lines sized for wind drag, current velocity, and seasonal drawdown.",
      },
    ],
    seoKeywords: ["floating solar PV floater", "HDPE solar mounting platform", "floating photovoltaic array"],
    featured: false,
    order: 7,
    localized: {
      es: {
        name: "Sistema Flotante Solar Fotovoltaico SP-2000",
        shortDescription:
          "Flotador modular HMWHDPE UV15 para plantas solares en embalses con inclinación de 12°, pasillos O&M y fijaciones 316L.",
      },
      fr: {
        name: "Système Flottant Photovoltaïque SP-2000",
        shortDescription:
          "Flotteur modulaire HMWHDPE UV15 pour centrales solaires sur réservoirs avec inclinaison 12° et visserie inox 316L.",
      },
      de: {
        name: "Floating-Solar-PV-Trägersystem SP-2000",
        shortDescription:
          "Modulares UV15-HMWHDPE-Solarschwimmersystem für Speicherbecken mit 12°-Neigung und 316L-Befestigungstechnik.",
      },
    },
  },
  {
    id: "short-pin-connector",
    name: "Wave-Resistant Connecting Pin PS-100",
    slug: "short-pin-connector-ps100",
    categoryId: "accessories",
    description:
      "High-shear interlocking connecting pins engineered to join four HMWHDPE pontoon corners at each junction while accommodating continuous wave articulation without loosening.",
    shortDescription:
      "Wave-resistant 4-corner pontoon connecting pin with UV-stabilized locking head and anti-loosening geometry.",
    features: [
      "High-shear HDPE/composite or 316L reinforced core options for wave-exposed sites",
      "Quarter-turn positive lock resists wave vibration backoff",
      "Fast vertical drop-in installation with simple T-wrench",
      "UV-stabilized cap and spacer rings protect corner lugs from wear",
    ],
    applications: [
      "FW-500 FPV O&M walkway assembly",
      "PP-5050 & WB-700 modular floating dock assembly",
      "Wave-exposed harbor pier reinforcement",
    ],
    selectionGuide: [
      "Estimate approximately 0.8–1.0 connecting pins per pontoon module plus 5% spare inventory.",
    ],
    specifications: [
      { label: "Compatibility", value: "PP-5050, FW-500, WB-700 interlocking lugs" },
      { label: "Pin Core Options", value: "High-density reinforced HDPE / 316L SS core" },
      { label: "Length", value: "200 mm (single layer) / 380 mm (double layer)" },
      { label: "Locking Method", value: "45° twist-lock with anti-vibration washer" },
    ],
    images: ["/images/products/ps100-1.webp"],
    imageAlts: ["Modular HDPE floating dock wave-resistant interlocking connecting pin and locking washers"],
    relatedProducts: ["standard-pontoon-50", "side-bolt-kit", "fpv-om-walkway-fw500"],
    faqs: [
      {
        question: "Are double-layer connecting pins available for WB-700 docks?",
        answer:
          "Yes. Long 380 mm heavy-shear connecting pins lock upper and lower pontoon layers together into a rigid double-buoyancy structure.",
      },
    ],
    seoKeywords: ["HDPE pontoon connecting pin", "wave resistant floating dock pin", "pontoon lug fastener"],
    featured: false,
    order: 8,
    localized: {
      es: {
        name: "Pin de Conexión Resistente al Oleaje PS-100",
        shortDescription:
          "Pin de unión de 4 esquinas resistente al oleaje con bloqueo antivibración para pontones modulares HMWHDPE.",
      },
      fr: {
        name: "Axe de Liaison Anti-Houle PS-100",
        shortDescription:
          "Axe d'assemblage 4 coins résistant à la houle avec verrouillage anti-desserrage pour pontons modulaires HMWHDPE.",
      },
      de: {
        name: "Wellenfester Verbindungsbolzen PS-100",
        shortDescription:
          "Schubfester 4-Eck-Verbindungsbolzen mit Vibrationssicherung für modulare HMWHDPE-Pontonverbindungen.",
      },
    },
  },
  {
    id: "side-bolt-kit",
    name: "316L Side Bolt Fastening Kit SB-200",
    slug: "side-bolt-fastening-kit-sb200",
    categoryId: "accessories",
    description:
      "Marine-grade 316L stainless steel perimeter tie bolts with oversized load-spreading washers and lock nuts. Eliminates lateral edge separation under wave surge and commercial boat impacts.",
    shortDescription:
      "Marine 316L stainless steel M12 perimeter side-bolt kit with oversized washers and lock nuts (50 sets/kit).",
    features: [
      "Certified 316L marine stainless steel resists chloride pitting in seawater",
      "M12 × 120 mm thread with oversized washer distributes clamping load cleanly",
      "Prevents lateral edge separation along workboat and walkway perimeters",
      "Supplied in export packs of 50 complete bolt, washer, and lock-nut sets",
    ],
    applications: [
      "Perimeter stiffening of WB-700 workboat docks",
      "FPV O&M walkway side rail and cable-tray attachment",
      "General modular floating dock edge locking",
    ],
    selectionGuide: [
      "Allow ~0.6 side bolts per pontoon along exposed dock perimeters and fender attachment zones.",
    ],
    specifications: [
      { label: "Alloy Grade", value: "AISI 316L Marine Stainless Steel" },
      { label: "Dimensions", value: "M12 × 120 mm" },
      { label: "Pack Size", value: "50 complete sets per kit" },
      { label: "Corrosion Reference", value: "ASTM B117 Salt Spray Tested" },
    ],
    images: ["/images/products/sb200-1.webp"],
    imageAlts: ["Marine-grade 316L stainless steel side bolts, oversized washers, and lock nuts for floating docks"],
    relatedProducts: ["short-pin-connector", "workboat-berthing-dock-wb700", "mooring-cleat-set"],
    faqs: [
      {
        question: "Why specify 316L stainless steel instead of standard 304 or zinc-plated steel?",
        answer:
          "316L contains molybdenum and low carbon content, preventing intergranular and chloride pitting corrosion in saltwater harbors and humid tropical reservoirs.",
      },
    ],
    seoKeywords: ["316L floating dock bolt", "stainless steel pontoon fastener", "marine side bolt kit"],
    featured: false,
    order: 9,
    localized: {
      es: {
        name: "Kit de Pernos Laterales 316L SB-200",
        shortDescription:
          "Juego de 50 pernos perimetrales M12 en acero inoxidable marino 316L con arandelas sobredimensionadas y tuercas.",
      },
      fr: {
        name: "Kit de Boulons Latéraux Inox 316L SB-200",
        shortDescription:
          "Lot de 50 boulons périphériques M12 en acier inoxydable marin 316L avec rondelles larges et écrous frein.",
      },
      de: {
        name: "316L-Seitenschrauben-Set SB-200",
        shortDescription:
          "50er-Set M12-Randverbindungsschrauben aus Marine-Edelstahl 316L mit Großflächenscheiben und Sicherungsmuttern.",
      },
    },
  },
  {
    id: "aluminum-gangway",
    name: "Marine Aluminum Access Gangway AG-400",
    slug: "aluminum-access-gangway-ag400",
    categoryId: "accessories",
    description:
      "6061-T6 marine-grade aluminum access gangway featuring a self-adjusting shore hinge, floating-end roller carriage, anti-slip decking, and dual 1,100 mm handrails for safe shore-to-dock transitions across tidal and reservoir level changes.",
    shortDescription:
      "6061-T6 marine aluminum access gangway (3 m–12 m) with anti-slip deck, dual handrails, and self-adjusting water-level rollers.",
    features: [
      "Corrosion-resistant 6061-T6 marine aluminum truss frame",
      "Self-adjusting shore hinge and dock-side HDPE roller track follow water-level shifts",
      "Anti-slip FRP or ribbed aluminum decking rated to 500 kg/m²",
      "Dual 1,100 mm safety handrails with 316L mounting fasteners",
      "Standard lengths from 3 m to 12 m; custom widths for O&M carts available",
    ],
    applications: [
      "Shore-to-walkway transition for FPV O&M corridors",
      "Commercial workboat pier and harbor access",
      "Marina and waterfront pedestrian boarding",
    ],
    selectionGuide: [
      "Choose gangway length >= 2.5× maximum vertical water-level variation to keep pedestrian slope comfortable.",
    ],
    specifications: [
      { label: "Frame Alloy", value: "6061-T6 Marine Aluminum + 316L Fasteners" },
      { label: "Clear Width", value: "1,200 mm (custom 1,500 mm for O&M carts)" },
      { label: "Standard Lengths", value: "3 / 4 / 6 / 8 / 10 / 12 meters" },
      { label: "Handrail Height", value: "1,100 mm both sides" },
      { label: "Live Load Rating", value: "500 kg/m²" },
    ],
    images: ["/images/products/ag400-1.webp"],
    imageAlts: ["Marine-grade aluminum floating dock access gangway ramp with anti-slip decking and dual handrails"],
    relatedProducts: ["workboat-berthing-dock-wb700", "fpv-om-walkway-fw500", "standard-pontoon-50"],
    faqs: [
      {
        question: "Can the AG-400 connect directly to HDPE floating pontoons?",
        answer:
          "Yes. We supply a wide load-distributing aluminum/HDPE transition roller plate that bolts across multiple pontoon lugs to distribute gangway end reactions smoothly.",
      },
    ],
    seoKeywords: ["marine aluminum gangway", "floating dock access ramp", "FPV walkway shore gangway"],
    featured: false,
    order: 10,
    localized: {
      es: {
        name: "Pasarela de Acceso en Aluminio Marino AG-400",
        shortDescription:
          "Pasarela de aluminio marino 6061-T6 (3–12 m) con piso antideslizante, doble barandilla y rodillos autoajustables.",
      },
      fr: {
        name: "Passerelle d'Accès en Aluminium Marin AG-400",
        shortDescription:
          "Passerelle en aluminium marin 6061-T6 (3 à 12 m) à platelage antidérapant, doubles garde-corps et rouleaux auto-articulés.",
      },
      de: {
        name: "Marine-Aluminium-Zugangsgangway AG-400",
        shortDescription:
          "6061-T6-Marine-Aluminium-Gangway (3–12 m) mit rutschfestem Belag, beidseitigem Geländer und Laufrollen.",
      },
    },
  },
  {
    id: "mooring-cleat-set",
    name: "316L Mooring Cleat & Anchor Kit MC-500",
    slug: "mooring-cleat-anchor-kit-mc500",
    categoryId: "accessories",
    description:
      "Complete 316L marine stainless steel mooring and anchoring hardware kit including 50 kN cast cleats, heavy-duty anchor brackets, pile guide sleeves, marine shackles, and elastic surge-damping mooring lines.",
    shortDescription:
      "316L stainless steel mooring hardware kit with 50 kN cleats, anchor brackets, pile guides, and elastic surge-absorbing lines.",
    features: [
      "Cast AISI 316L stainless steel cleats rated to 50 kN breaking strength",
      "Heavy-duty 316L anchor brackets distribute mooring tension across multiple HDPE lugs",
      "Compatible with deadweight sinkers, helical seabed anchors, or steel guide piles",
      "UV-stabilized elastic mooring rodes damp peak wave shock loads",
    ],
    applications: [
      "FPV O&M walkway and inverter platform reservoir anchoring",
      "Commercial workboat dock vessel tie-up and pile mooring",
      "Coastal marina anchor systems",
    ],
    selectionGuide: [
      "Share water depth, seabed soil type, wind speed, and drawdown range for preliminary anchor spacing guidance.",
    ],
    specifications: [
      { label: "Hardware Alloy", value: "AISI 316L Marine Stainless Steel" },
      { label: "Cleat Breaking Load", value: "50 kN (5,000 kg)" },
      { label: "Shackles & Brackets", value: "316L heavy-duty marine shackles & lug plates" },
      { label: "Mooring Line Option", value: "22 mm elastic marine polyamide / polyester" },
    ],
    images: ["/images/products/mc500-1.webp"],
    imageAlts: ["Cast 316L marine stainless steel boat mooring cleat and anchoring hardware mounted for dock use"],
    relatedProducts: ["workboat-berthing-dock-wb700", "fpv-om-walkway-fw500", "side-bolt-kit"],
    faqs: [
      {
        question: "Do you supply pile guides as well as chain/elastic anchor brackets?",
        answer:
          "Yes. Both 316L external/internal pile guide rings with HDPE wear rollers and catenary/elastic anchor lug brackets are available depending on seabed and water depth.",
      },
    ],
    seoKeywords: ["316L marine mooring cleat", "HDPE floating dock anchor kit", "FPV walkway mooring hardware"],
    featured: false,
    order: 11,
    localized: {
      es: {
        name: "Kit de Cornamusa y Fondeo 316L MC-500",
        shortDescription:
          "Kit de fondeo marino en acero inoxidable 316L con cornamusas de 50 kN, soportes de anclaje, guías de pilotes y líneas elásticas.",
      },
      fr: {
        name: "Kit Taquet d'Amarrage et Ancrage 316L MC-500",
        shortDescription:
          "Kit d'ancrage marin inox 316L avec taquets 50 kN, pattes d'amarrage, guides sur pieux et aussières élastiques.",
      },
      de: {
        name: "316L-Festmacherklampen- & Anker-Set MC-500",
        shortDescription:
          "Marine-Verankerungsset aus Edelstahl 316L mit 50-kN-Klampen, Ankerbeschlägen, Pfahlführungen und elastischen Leinen.",
      },
    },
  },
]

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug)
}

export function getLocalizedCategory(cat: ProductCategory, locale: Locale) {
  const loc = cat.localized[locale] || cat.localized.en
  return {
    ...cat,
    name: loc.name,
    description: loc.description,
    imageAlt: loc.imageAlt,
  }
}

export function getLocalizedProduct(product: Product, locale: Locale) {
  if (locale === "en") return product
  const override = product.localized?.[locale]
  if (!override) return product
  return {
    ...product,
    name: override.name ?? product.name,
    shortDescription: override.shortDescription ?? product.shortDescription,
    description: override.description ?? product.description,
    imageAlts: override.imageAlts ?? product.imageAlts,
    features: override.features ?? product.features,
    applications: override.applications ?? product.applications,
    selectionGuide: override.selectionGuide ?? product.selectionGuide,
    faqs: override.faqs ?? product.faqs,
  }
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getSiblingProducts(productId: string): Product[] {
  const product = products.find((p) => p.id === productId)
  if (!product) return []
  return getProductsByCategory(product.categoryId).filter((p) => p.id !== productId)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId).sort((a, b) => a.order - b.order)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured).sort((a, b) => a.order - b.order)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(productId: string): Product[] {
  const product = products.find((p) => p.id === productId)
  if (!product) return []
  return product.relatedProducts
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined)
}
