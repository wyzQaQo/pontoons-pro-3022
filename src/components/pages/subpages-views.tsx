import Link from "next/link"
import {
  Anchor,
  Building2,
  Sun,
  HardHat,
  Ship,
  Waves,
  ArrowRight,
  Shield,
  Cog,
  FlaskConical,
  Package,
  Truck,
  Gauge,
  ClipboardCheck,
  FileCheck,
  Award,
  Calculator,
  BookOpen,
  Wrench,
  Layers,
} from "lucide-react"
import { siteConfig } from "@/config/site"
import { localePath, type Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

type LocalizedItem = {
  title: string
  description: string
  meta?: string
  tags?: string[]
}

const SECTOR_CONTENT: Record<Locale, LocalizedItem[]> = {
  en: [
    {
      title: "Floating Solar (FPV) Reservoirs",
      description:
        "UV15 food and marine-grade HMWHDPE O&M walkways, floating inverter decks, and cable bridges built for utility solar plants.",
      tags: ["FPV O&M catwalks", "Inverter service decks", "DC/AC cable troughs", "316L drawdown mooring"],
    },
    {
      title: "Commercial Workboat Harbors",
      description:
        "Double-layer 700 kg/m² HMWHDPE berthing piers with EPDM rub-rails and 50 kN 316L cleats for patrol, survey, and utility craft.",
      tags: ["Workboat berthing", "Pilot & survey docks", "Crew transfer stages", "Heavy impact fenders"],
    },
    {
      title: "Yacht Marinas & Waterfronts",
      description:
        "Modular walkways, berthing fingers, PWC drive-on slips, and marine aluminum access gangways engineered for coastal and inland marinas.",
      tags: ["Marina main piers", "Berthing fingers", "Jet ski slips", "Aluminum gangways"],
    },
    {
      title: "Marine Construction & Dredging",
      description:
        "High-buoyancy 1,000 kg/m² PP-1000 modular work platforms for pump skids, pipeline floats, and shoreline civil works.",
      tags: ["Dredging support", "Pump platforms", "Equipment staging", "Temporary work bridges"],
    },
    {
      title: "Aquaculture & Fisheries",
      description:
        "Corrosion-free floating walkways, feed stations, and harvest vessel docks that withstand continuous salt spray and UV exposure.",
      tags: ["Cage walkways", "Feeding decks", "Harvest berths", "UV15 durability"],
    },
    {
      title: "Public Access & Emergency Response",
      description:
        "Rapidly deployable modular access piers, rescue craft launch docks, and flood-response floating bridges.",
      tags: ["Public access piers", "Rescue launch docks", "Flood bridges", "Tool-minimal assembly"],
    },
  ],
  es: [
    {
      title: "Embalses de Solar Flotante (FPV)",
      description:
        "Pasarelas O&M, plataformas de inversores y puentes de cableado en HMWHDPE UV15 grado alimentario y marino.",
      tags: ["Pasarelas O&M FPV", "Plataformas de inversores", "Canales DC/AC", "Fondeo 316L"],
    },
    {
      title: "Puertos de Embarcaciones de Trabajo",
      description:
        "Muelles en doble capa de 700 kg/m² con defensas EPDM y cornamusas 316L de 50 kN para barcos de servicio y batimetría.",
      tags: ["Atraque de trabajo", "Lanchas de inspección", "Embarque de cuadrillas", "Defensas continuas"],
    },
    {
      title: "Marinas y Accesos Costeros",
      description:
        "Pantalanes modulares, fingers de amarre, plataformas drive-on para motos de agua y pasarelas de aluminio marino.",
      tags: ["Pantalanes principales", "Fingers de amarre", "Plataformas PWC", "Pasarelas de aluminio"],
    },
    {
      title: "Construcción Marina y Dragado",
      description:
        "Plataformas modulares PP-1000 de 1000 kg/m² para bombas, flotadores de tubería y obras costeras.",
      tags: ["Apoyo a dragado", "Plataformas de bombeo", "Acopio de equipos", "Puentes temporales"],
    },
    {
      title: "Acuicultura y Pesca Comercial",
      description:
        "Pasarelas libres de corrosión, estaciones de alimentación y atraque de embarcaciones de cosecha.",
      tags: ["Pasarelas de jaulas", "Cubiertas de carga", "Atraque de servicio", "Resistencia UV15"],
    },
    {
      title: "Accesos Públicos y Emergencias",
      description:
        "Embarcaderos modulares de despliegue rápido para rescate acuático y pasarelas de contingencia.",
      tags: ["Muelles públicos", "Lanchas de rescate", "Puentes de emergencia", "Montaje rápido"],
    },
  ],
  fr: [
    {
      title: "Réservoirs Solaires Flottants (FPV)",
      description:
        "Passerelles O&M, plateformes onduleurs et ponts câbles en HMWHDPE UV15 qualité marine et alimentaire.",
      tags: ["Passerelles O&M FPV", "Plateformes onduleurs", "Goulottes DC/AC", "Ancrage 316L"],
    },
    {
      title: "Ports de Bateaux de Travail",
      description:
        "Quais double couche 700 kg/m² avec défenses EPDM et taquets inox 316L de 50 kN pour navires de servitude et hydrographie.",
      tags: ["Accostage servitude", "Vedettes d'inspection", "Embarquement O&M", "Défenses continues"],
    },
    {
      title: "Marinas et Aménagements Côtiers",
      description:
        "Appontements modulaires, catways, rampes jet-ski drive-on et passerelles d'accès en aluminium marin.",
      tags: ["Pontons principaux", "Catways", "Rampes jet-ski", "Passerelles aluminium"],
    },
    {
      title: "Travaux Maritimes et Dragage",
      description:
        "Plateformes modulaires PP-1000 à 1 000 kg/m² pour skids de pompage, conduites et chantiers nautiques.",
      tags: ["Appui dragage", "Plateformes pompage", "Stockage matériel", "Ponts provisoires"],
    },
    {
      title: "Aquaculture et Pêche Professionnelle",
      description:
        "Passerelles anticorrosion, postes d'alimentation et quais d'exploitation résistant aux embruns et aux UV.",
      tags: ["Passerelles cages", "Ponts d'alimentation", "Quais récolte", "Durabilité UV15"],
    },
    {
      title: "Accès Publics et Secours Nautiques",
      description:
        "Appontements à déploiement rapide pour embarcations de secours et franchissements temporaires.",
      tags: ["Pontons publics", "Bases de secours", "Passerelles crue", "Assemblage rapide"],
    },
  ],
  de: [
    {
      title: "Floating-Solar-Speicherbecken (FPV)",
      description:
        "FPV-O&M-Wartungsstege, Wechselrichter-Decks und Kabelbrücken aus UV15-HMWHDPE in Marine- und Speicherqualität.",
      tags: ["FPV-Wartungsstege", "Wechselrichter-Decks", "DC/AC-Kabelkanäle", "316L-Verankerung"],
    },
    {
      title: "Gewerbliche Arbeitsboot-Häfen",
      description:
        "Doppellagige 700-kg/m²-Anleger mit EPDM-Fendern und 50-kN-Klampen aus Edelstahl 316L für Betriebs- und Vermessungsboote.",
      tags: ["Arbeitsboot-Anleger", "Vermessungsboote", "Crew-Transfer", "Rammschutzfender"],
    },
    {
      title: "Yachthäfen & Uferanlagen",
      description:
        "Modulare Hauptstege, Fingerstege, Jet-Ski-Auffahrmodule und Marine-Aluminium-Gangways für Küsten- und Binnenmarinas.",
      tags: ["Hauptstege", "Fingerstege", "Jet-Ski-Plätze", "Alu-Gangways"],
    },
    {
      title: "Wasserbau & Baggerarbeiten",
      description:
        "Hochauftriebs-Plattformen PP-1000 mit 1.000 kg/m² für Pumpen-Skids, Rohrleitungen und Uferbaustellen.",
      tags: ["Baggerunterstützung", "Pumpenplattformen", "Geräteflächen", "Behelfsbrücken"],
    },
    {
      title: "Aquakultur & Fischerei",
      description:
        "Korrosionsfreie Wartungsgänge, Fütterungsdecks und Anleger für Ernteboote im dauerhaften Seewassereinsatz.",
      tags: ["Käfigstege", "Fütterungsdecks", "Ernteanleger", "UV15-Beständigkeit"],
    },
    {
      title: "Öffentliche Zugänge & Einsatzdienste",
      description:
        "Schnell montierbare modulare Einsatzstege für Rettungsboote, Wasserwacht und Hochwasserbrücken.",
      tags: ["Öffentliche Stege", "Rettungsanleger", "Einsatzbrücken", "Schnellmontage"],
    },
  ],
}

export function IndustriesView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const m = getMessages(locale)
  const items = SECTOR_CONTENT[locale]
  const icons = [
    <Sun key="sun" size={24} aria-hidden="true" />,
    <Ship key="ship" size={24} aria-hidden="true" />,
    <Anchor key="anchor" size={24} aria-hidden="true" />,
    <HardHat key="hat" size={24} aria-hidden="true" />,
    <Waves key="waves" size={24} aria-hidden="true" />,
    <Building2 key="bldg" size={24} aria-hidden="true" />,
  ]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.industriesEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.industriesHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.industriesDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              FPV O&M Modular Floating Walkway FW-500
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/workboat-berthing-dock-wb700")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Commercial Workboat Floating Dock WB-700
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, i) => (
            <div key={item.title} className="card-cq">
              <div className="glass-card p-6 h-full flex flex-col spotlight-container">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 text-primary">
                  {icons[i % icons.length]}
                </div>
                <h2 className="text-lg font-bold mb-2.5">{item.title}</h2>
                <p className="text-sm text-white/55 leading-relaxed mb-5 flex-1">{item.description}</p>
                <div>
                  <p className="text-[11px] text-white/40 uppercase tracking-wider mb-2">
                    {s.applicationsLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags?.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href={localePath(locale, "/contact")} className="btn-primary !px-9 !py-3.5 group">
            <span>{s.industriesCta}</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

const ABOUT_PILLARS: Record<Locale, LocalizedItem[]> = {
  en: [
    {
      title: "Verifiable Physical Specifications",
      description:
        "We publish realistic module weights, 350+ to 1,000 kg/m² buoyancy tables, wall-thickness tolerances, and 4:1 design safety factors without inflated claims.",
    },
    {
      title: "UV15 Food & Marine HMWHDPE",
      description:
        "Virgin high-molecular-weight HDPE resin with UV15 stabilization supports drinking-water FPV reservoirs and coastal saltwater berths alike.",
    },
    {
      title: "316L Marine Mooring Ecosystem",
      description:
        "Every walkway and workboat pier pairs with corrosion-resistant 316L stainless steel cleats, side-tie bolts, pile guides, and elastic mooring hardware.",
    },
    {
      title: "End-to-End Engineering Support",
      description:
        "From initial CAD layout and Bill of Materials to container load optimization and on-water assembly guidance for EPC and marine contractors.",
    },
  ],
  es: [
    {
      title: "Especificaciones Físicas Verificables",
      description:
        "Publicamos pesos reales por módulo, tablas de flotabilidad de 350+ a 1000 kg/m², espesores de pared y factor de seguridad 4:1.",
    },
    {
      title: "HMWHDPE UV15 Grado Marino y Embalse",
      description:
        "Resina virgen de alto peso molecular estabilizada UV15 adecuada tanto para embalses solares FPV como para atraques marinos.",
    },
    {
      title: "Ecosistema de Fondeo en Acero 316L",
      description:
        "Cada pasarela y muelle comercial se integra con cornamusas, pernos laterales, guías de pilotes y anclajes en acero inoxidable 316L.",
    },
    {
      title: "Soporte Técnico de Principio a Fin",
      description:
        "Desde plano CAD preliminar y lista de materiales hasta cubicaje de contenedores y asistencia de montaje para equipos EPC.",
    },
  ],
  fr: [
    {
      title: "Spécifications Physiques Vérifiables",
      description:
        "Nous fournissons des masses unitaires réelles, des courbes de flottabilité de 350+ à 1 000 kg/m² et un coefficient de sécurité 4:1.",
    },
    {
      title: "HMWHDPE UV15 Qualité Marine et Réservoir",
      description:
        "Résine vierge à haut poids moléculaire stabilisée UV15 adaptée aux réservoirs solaires FPV comme aux quais en eau salée.",
    },
    {
      title: "Écosystème d'Ancrage Inox 316L",
      description:
        "Chaque passerelle et quai de travail s'associe aux taquets, boulons latéraux, guides sur pieux et pattes d'amarrage en inox 316L.",
    },
    {
      title: "Accompagnement Ingénierie Complet",
      description:
        "De l'implantation CAO et de la nomenclature jusqu'à l'optimisation conteneur et aux instructions d'assemblage sur site.",
    },
  ],
  de: [
    {
      title: "Nachvollziehbare technische Kennwerte",
      description:
        "Wir dokumentieren reale Modulgewichte, Auftriebswerte von 350+ bis 1.000 kg/m², Wandstärken und einen 4:1-Sicherheitsfaktor ohne überhöhte Angaben.",
    },
    {
      title: "UV15-HMWHDPE in Marine- & Speicherqualität",
      description:
        "Hochmolekulares HDPE-Neugranulat mit UV15-Stabilisierung eignet sich sowohl für FPV-Trinkwasserbecken als auch für Seewasserhäfen.",
    },
    {
      title: "Durchgängige 316L-Verankerungstechnik",
      description:
        "Alle Wartungsstege und Arbeitsboot-Anleger werden mit korrosionsbeständigen 316L-Klampen, Seitenschrauben und Pfahlführungen geliefert.",
    },
    {
      title: "Projektbegleitung für EPC & Wasserbau",
      description:
        "Von der Vorauslegung mit Stückliste über die Container-Stauliste bis zur schweißfreien Montageunterstützung vor Ort.",
    },
  ],
}

export function AboutView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const b = getMessages(locale).benchmarks
  const m = getMessages(locale)
  const pillars = ABOUT_PILLARS[locale]
  const icons = [
    <Shield key="s" size={22} aria-hidden="true" />,
    <Sun key="sun" size={22} aria-hidden="true" />,
    <Anchor key="a" size={22} aria-hidden="true" />,
    <Layers key="l" size={22} aria-hidden="true" />,
  ]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.aboutEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.aboutHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.aboutDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              HDPE Modular Pontoon Cube PP-5050
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/heavy-duty-industrial-pontoon-pp1000")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Heavy-Duty Industrial Pontoon PP-1000
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
          {b.items.map((stat) => (
            <div key={stat.label} className="glass-card p-5 text-center">
              <p className="text-2xl font-bold text-gradient">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="text-white/55 leading-relaxed max-w-5xl mx-auto text-center mb-16">
          Every project we ship starts with a specific floating dock system. If you are comparing options, our
          {" "}
          <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Modular Floating Docks
          </Link>
          {" "}
          family — from the standard 500×500×400 mm{" "}
          <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            HDPE Modular Pontoon Cube PP-5050
          </Link>
          {" "}
          to the 1,000 kg/m²{" "}
          <Link href={localePath(locale, "/products/heavy-duty-industrial-pontoon-pp1000")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Heavy-Duty Industrial Pontoon PP-1000
          </Link>
          {" "}
          — is built on the same UV15-stabilized HMWHDPE platform described on our{" "}
          <Link href={localePath(locale, "/blog")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            engineering blog
          </Link>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-5xl mx-auto">
          {pillars.map((val, i) => (
            <div key={val.title} className="glass-card p-6">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                {icons[i % icons.length]}
              </div>
              <h2 className="font-bold text-base mb-2">{val.title}</h2>
              <p className="text-sm text-white/55 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href={localePath(locale, "/contact")} className="btn-primary !px-9 !py-3.5 group">
            <span>{s.aboutCta}</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

const FACTORY_STEPS: Record<Locale, LocalizedItem[]> = {
  en: [
    {
      title: "1. Incoming Virgin HMWHDPE Resin Check",
      description:
        "Every resin lot is checked for density (ISO 1183), Melt Flow Index (ISO 1133), and UV15 masterbatch dosage prior to extrusion.",
    },
    {
      title: "2. Automated Blow-Molding & Lug Forming",
      description:
        "Parison wall-thickness profiling ensures uniform corner lug thickness and one-piece sealed hollow chambers with zero leakage seams.",
    },
    {
      title: "3. Batch Weight, Dimension & Pressure Verification",
      description:
        "Production samples undergo dimensional lug-fit gauge checks, weight verification, air-tightness testing, and mechanical load validation.",
    },
    {
      title: "4. 316L Hardware Kitting & Container Optimization",
      description:
        "Connecting pins, 316L side bolts, cleats, and fenders are kitted by dock zone and stacked to maximize 20GP / 40HQ sea-container utilization.",
    },
    {
      title: "5. Export Logistics & Documentation",
      description:
        "Complete packing lists, HS code declarations, material batch certificates, and CIF/FOB sea-freight coordination to your project port.",
    },
  ],
  es: [
    {
      title: "1. Control de Resina Virgen HMWHDPE",
      description:
        "Cada lote se verifica en densidad (ISO 1183), índice de fluidez (ISO 1133) y dosificación de estabilizante UV15 antes del soplado.",
    },
    {
      title: "2. Moldeo por Soplado y Conformado de Orejetas",
      description:
        "El control de espesor del parison garantiza orejetas homogéneas y cámaras huecas herméticas sin riesgo de entrada de agua.",
    },
    {
      title: "3. Verificación por Lote de Peso y Estanqueidad",
      description:
        "Se comprueban tolerancias de encaje, peso unitario, hermeticidad y resistencia mecánica en muestras de cada corrida.",
    },
    {
      title: "4. Preparación de Kits 316L y Estiba en Contenedor",
      description:
        "Pines, pernos 316L, cornamusas y defensas se empaquetan por zonas de montaje para optimizar contenedores 20GP y 40HQ.",
    },
    {
      title: "5. Logística Internacional y Documentación",
      description:
        "Entrega de listas de empaque, certificados de lote de material y coordinación marítima FOB/CIF hasta su puerto.",
    },
  ],
  fr: [
    {
      title: "1. Contrôle de la Résine Vierge HMWHDPE",
      description:
        "Chaque lot est contrôlé en densité (ISO 1183), indice de fluidité (ISO 1133) et dosage d'additifs UV15 avant soufflage.",
    },
    {
      title: "2. Moulage par Soufflage et Maîtrise d'Épaisseur",
      description:
        "La régulation de paraison assure une épaisseur uniforme des oreilles d'assemblage et des flotteurs parfaitement étanches.",
    },
    {
      title: "3. Vérification de Lot\u202f: Masse, Cotes et Étanchéité",
      description:
        "Contrôle des gabarits d'emboîtement, du poids unitaire, de l'étanchéité à l'air et de la tenue mécanique par série.",
    },
    {
      title: "4. Préparation des Kits 316L et Colisage Conteneur",
      description:
        "Axes, boulons inox 316L, taquets et défenses sont regroupés par zone pour optimiser le chargement en 20GP et 40HQ.",
    },
    {
      title: "5. Logistique Export et Dossier Technique",
      description:
        "Fourniture des listes de colisage, certificats matière de lot et expédition maritime FOB/CIF vers votre port.",
    },
  ],
  de: [
    {
      title: "1. Wareneingangsprüfung HMWHDPE-Neugranulat",
      description:
        "Jede Rohstoffcharge wird vor der Produktion auf Dichte (ISO 1183), Schmelzindex (ISO 1133) und UV15-Additivanteil geprüft.",
    },
    {
      title: "2. Blasformen mit definierter Wandstärkensteuerung",
      description:
        "Die Parison-Wanddickenregelung sichert gleichmäßige Verbindungslaschen und dicht geschlossene Auftriebskörper.",
    },
    {
      title: "3. Chargenprüfung auf Maßhaltigkeit & Dichtheit",
      description:
        "Stichproben jeder Serie durchlaufen Passlehren-Prüfungen, Gewichtskontrollen, Dichtheits- und Belastungstests.",
    },
    {
      title: "4. 316L-Kommissionierung & Containeroptimierung",
      description:
        "Verbindungsbolzen, 316L-Schrauben, Klampen und Fender werden bauabschnittsweise verpackt und 20GP/40HQ-optimiert gestaut.",
    },
    {
      title: "5. Exportlogistik & Lieferdokumentation",
      description:
        "Vollständige Packlisten, Material-Chargenzeugnisse und FOB/CIF-Seefrachtkoordination bis zu Ihrem Zielhafen.",
    },
  ],
}

export function FactoryView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const m = getMessages(locale)
  const steps = FACTORY_STEPS[locale]
  const icons = [
    <Cog key="1" size={22} aria-hidden="true" />,
    <Layers key="2" size={22} aria-hidden="true" />,
    <FlaskConical key="3" size={22} aria-hidden="true" />,
    <Package key="4" size={22} aria-hidden="true" />,
    <Truck key="5" size={22} aria-hidden="true" />,
  ]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.factoryEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.factoryHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.factoryDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              HDPE Modular Pontoon Cube PP-5050
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/workboat-berthing-dock-wb700")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Commercial Workboat Floating Dock WB-700
            </Link>
            .
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          {steps.map((step, i) => (
            <div key={step.title} className="glass-card p-6 flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                {icons[i % icons.length]}
              </div>
              <div>
                <h2 className="font-bold text-base mb-1.5">{step.title}</h2>
                <p className="text-sm text-white/55 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-white/55 leading-relaxed max-w-4xl mx-auto mt-10 text-center">
          The same blow-molding and kitting line produces every dock system we ship. Browse the
          {" "}
          <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Modular Floating Docks
          </Link>
          {" "}
          catalog — including the 350 kg/m²{" "}
          <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            HDPE Modular Pontoon Cube PP-5050
          </Link>
          {" "}
          and the 1,000 kg/m²{" "}
          <Link href={localePath(locale, "/products/heavy-duty-industrial-pontoon-pp1000")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Heavy-Duty Industrial Pontoon PP-1000
          </Link>
          {" "}
          — so you can match the factory spec to your project's load rating before you request a quote.
        </p>
      </div>
    </div>
  )
}

const QUALITY_TESTS: Record<Locale, LocalizedItem[]> = {
  en: [
    {
      title: "Buoyancy & Static Load Verification",
      description:
        "Batch sampling confirms net buoyancy ratings (350+ kg/m² single-layer, 700 kg/m² double-layer) and lug tensile strength.",
      meta: "4:1 Design Safety Factor",
    },
    {
      title: "UV Accelerated Weathering Reference",
      description:
        "UV15-stabilized HMWHDPE formulations are specified against ASTM G154 accelerated weathering to retain impact strength outdoors.",
      meta: "ASTM G154 Reference",
    },
    {
      title: "Salt Spray Hardware Corrosion Check",
      description:
        "Marine 316L stainless steel bolts, cleats, and anchor brackets are verified against saltwater corrosion standards.",
      meta: "ASTM B117 / AISI 316L",
    },
    {
      title: "Lug Fit & Dimensional Inspection",
      description:
        "Interlocking lug spacing, pin-bore concentricity, and module flatness are gauge-checked before export palletizing.",
      meta: "ISO 2768-m Tolerance",
    },
    {
      title: "Virgin Resin & Leachate Compliance",
      description:
        "Incoming virgin HMWHDPE batches are verified for density, Melt Flow Index, and RoHS/REACH compliance for reservoir projects.",
      meta: "ISO 1183 / ISO 1133",
    },
  ],
  es: [
    {
      title: "Verificación de Flotabilidad y Carga",
      description:
        "El muestreo por lote verifica la flotabilidad nominal (350+ kg/m² monocapa, 700 kg/m² doble capa) y la tracción en orejetas.",
      meta: "Factor de Seguridad 4:1",
    },
    {
      title: "Referencia de Intemperie UV",
      description:
        "Las formulaciones HMWHDPE UV15 se especifican conforme a ensayos de envejecimiento acelerado ASTM G154.",
      meta: "Referencia ASTM G154",
    },
    {
      title: "Control de Corrosión en Herrajes 316L",
      description:
        "Pernos, cornamusas y soportes de fondeo en acero inoxidable 316L se verifican frente a niebla salina marina.",
      meta: "ASTM B117 / AISI 316L",
    },
    {
      title: "Inspección Dimensional de Orejetas",
      description:
        "Se controla el paso entre orejetas, la concentricidad de alojamientos y la planitud antes del embalaje.",
      meta: "Tolerancia ISO 2768-m",
    },
    {
      title: "Conformidad de Resina Virgen",
      description:
        "Verificación de densidad, fluidez y conformidad RoHS/REACH para proyectos en embalses de agua.",
      meta: "ISO 1183 / ISO 1133",
    },
  ],
  fr: [
    {
      title: "Vérification Flottabilité et Charge",
      description:
        "Contrôle par lot de la flottabilité nominale (350+ kg/m² simple couche, 700 kg/m² double couche) et tenue des oreilles.",
      meta: "Coefficient 4:1",
    },
    {
      title: "Référence Vieillissement UV",
      description:
        "Formulation HMWHDPE UV15 spécifiée selon la méthode de vieillissement accéléré ASTM G154.",
      meta: "Référence ASTM G154",
    },
    {
      title: "Résistance Corrosion Accastillage 316L",
      description:
        "Boulons, taquets et pattes d'amarrage en inox 316L vérifiés face aux atmosphères salines.",
      meta: "ASTM B117 / AISI 316L",
    },
    {
      title: "Contrôle Dimensionnel d'Assemblage",
      description:
        "Vérification par gabarit de l'entraxe des oreilles, des alésages d'axes et de la planéité avant expédition.",
      meta: "Tolérance ISO 2768-m",
    },
    {
      title: "Conformité Résine Vierge",
      description:
        "Contrôle de densité, d'indice de fluidité et de conformité RoHS/REACH pour réservoirs d'eau.",
      meta: "ISO 1183 / ISO 1133",
    },
  ],
  de: [
    {
      title: "Auftriebs- & Lastprüfung",
      description:
        "Chargenstichproben bestätigen den Nennauftrieb (350+ kg/m² einlagig, 700 kg/m² doppellagig) sowie die Laschenfestigkeit.",
      meta: "4:1 Sicherheitsfaktor",
    },
    {
      title: "UV-Bewitterungsreferenz",
      description:
        "UV15-stabilisierte HMWHDPE-Rezepturen orientieren sich an der beschleunigten UV-Prüfung nach ASTM G154.",
      meta: "ASTM G154 Referenz",
    },
    {
      title: "Salzsprüh- & Korrosionskontrolle 316L",
      description:
        "Seitenschrauben, Klampen und Ankerbeschläge aus Edelstahl 316L werden auf Seewasserbeständigkeit geprüft.",
      meta: "ASTM B117 / AISI 316L",
    },
    {
      title: "Maß- & Passformkontrolle",
      description:
        "Laschenabstände, Bolzenbohrungen und Ebenheit werden vor dem Exportversand mit Prüflehren kontrolliert.",
      meta: "Toleranz ISO 2768-m",
    },
    {
      title: "Neugranulat- & Speicher-Konformität",
      description:
        "Prüfung auf Dichte, Schmelzindex und RoHS/REACH-Konformität für sensible Wasserbau- und FPV-Projekte.",
      meta: "ISO 1183 / ISO 1133",
    },
  ],
}

export function QualityView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const m = getMessages(locale)
  const tests = QUALITY_TESTS[locale]
  const icons = [
    <Gauge key="1" size={20} aria-hidden="true" />,
    <FlaskConical key="2" size={20} aria-hidden="true" />,
    <ClipboardCheck key="3" size={20} aria-hidden="true" />,
    <FileCheck key="4" size={20} aria-hidden="true" />,
    <Shield key="5" size={20} aria-hidden="true" />,
  ]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.qualityEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.qualityHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.qualityDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              HDPE Modular Pontoon Cube PP-5050
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/mooring-cleat-anchor-kit-mc500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              316L Mooring Cleat & Anchor Kit MC-500
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tests.map((test, i) => (
            <div key={test.title} className="glass-card p-6 flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                {icons[i % icons.length]}
              </div>
              <h2 className="font-bold text-base mb-2">{test.title}</h2>
              <p className="text-sm text-white/55 leading-relaxed mb-4 flex-1">{test.description}</p>
              {test.meta && (
                <span className="self-start text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/55">
                  {test.meta}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="text-white/55 leading-relaxed max-w-5xl mx-auto text-center mt-16">
          These same verification methods apply to every dock system in our
          {" "}
          <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Modular Floating Docks
          </Link>
          {" "}
          range. The UV15 package that passes ASTM G154 is what gives the
          {" "}
          <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            HDPE Modular Pontoon Cube PP-5050
          </Link>
          {" "}
          its 15-year UV warranty, and the ASTM B117 benchmark governs the
          {" "}
          <Link href={localePath(locale, "/products/mooring-cleat-anchor-kit-mc500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            316L Mooring Cleat & Anchor Kit MC-500
          </Link>
          {" "}
          hardware that holds it all in place.
        </p>
      </div>
    </div>
  )
}

const STANDARDS_ITEMS: Record<Locale, LocalizedItem[]> = {
  en: [
    {
      title: "ISO 9001 Quality Process Reference",
      description:
        "Documented production traceability from raw virgin HMWHDPE resin batch intake through final export container inspection.",
      meta: "Quality Management",
    },
    {
      title: "ASTM G154 UV Weathering Reference",
      description:
        "Accelerated fluorescent UV exposure protocol used to evaluate UV15 marine stabilizer retention in high-irradiance regions.",
      meta: "UV Stability",
    },
    {
      title: "ASTM B117 Salt Spray Reference",
      description:
        "Corrosion evaluation benchmark applied to 316L stainless steel mooring cleats, side bolts, and galvanized marine chains.",
      meta: "Marine Corrosion",
    },
    {
      title: "ISO 1183 & ISO 1133 Polymer QC",
      description:
        "Standard density and Melt Flow Index resin verification methods ensuring uniform blow-molded HMWHDPE mechanical properties.",
      meta: "Polymer Verification",
    },
    {
      title: "RoHS & REACH Material Compliance",
      description:
        "Heavy-metal-free virgin polymer formulation designed for ecologically sensitive lakes, drinking-water reservoirs, and EU/UK markets.",
      meta: "Environmental Compliance",
    },
    {
      title: "Third-Party Pre-Shipment Inspection",
      description:
        "Independent pre-shipment dimensional, buoyancy, and load-test witnessing can be arranged per purchase order upon client request.",
      meta: "On-Request Verification",
    },
  ],
  es: [
    {
      title: "Gestión de Calidad ISO 9001",
      description:
        "Trazabilidad documentada desde la recepción de resina virgen HMWHDPE hasta la inspección final de contenedor.",
      meta: "Gestión de Calidad",
    },
    {
      title: "Referencia UV ASTM G154",
      description:
        "Protocolo de envejecimiento UV acelerado aplicado para evaluar el paquete estabilizador UV15 en climas de alta radiación.",
      meta: "Estabilidad UV",
    },
    {
      title: "Referencia de Niebla Salina ASTM B117",
      description:
        "Método de evaluación anticorrosión para cornamusas, pernos laterales 316L y herrajes marinos.",
      meta: "Corrosión Marina",
    },
    {
      title: "Control Polimérico ISO 1183 / ISO 1133",
      description:
        "Verificación de densidad e índice de fluidez de la resina virgen HMWHDPE antes del moldeo por soplado.",
      meta: "Control de Resina",
    },
    {
      title: "Conformidad RoHS y REACH",
      description:
        "Formulación libre de metales pesados adecuada para embalses de agua y normativa ambiental europea.",
      meta: "Cumplimiento Ambiental",
    },
    {
      title: "Inspección de Terceros Pre-Embarque",
      description:
        "Disponibilidad de inspección independiente de dimensiones, peso y pruebas de carga por pedido bajo solicitud.",
      meta: "Bajo Solicitud",
    },
  ],
  fr: [
    {
      title: "Processus Qualité ISO 9001",
      description:
        "Traçabilité documentée depuis la réception des lots de résine HMWHDPE vierge jusqu'au contrôle avant empotage.",
      meta: "Management Qualité",
    },
    {
      title: "Référence Vieillissement UV ASTM G154",
      description:
        "Protocole d'exposition UV accélérée évaluant la tenue du stabilisant UV15 sous fort ensoleillement.",
      meta: "Stabilité UV",
    },
    {
      title: "Référence Brouillard Salin ASTM B117",
      description:
        "Méthode d'évaluation anticorrosion pour taquets, boulons latéraux inox 316L et accessoires d'ancrage.",
      meta: "Corrosion Marine",
    },
    {
      title: "Contrôle Polymère ISO 1183 / ISO 1133",
      description:
        "Vérification de densité et d'indice de fluidité de la résine HMWHDPE garantissant des parois homogènes.",
      meta: "Contrôle Résine",
    },
    {
      title: "Conformité Matériaux RoHS et REACH",
      description:
        "Formulation polymère vierge sans métaux lourds adaptée aux réservoirs sensibles et aux marchés européens.",
      meta: "Environnement",
    },
    {
      title: "Inspection Indépendante Avant Expédition",
      description:
        "Possibilité d'organiser une inspection tierce partie des cotes, masses et essais de charge selon commande.",
      meta: "Sur Demande",
    },
  ],
  de: [
    {
      title: "ISO 9001 Prozessführung",
      description:
        "Dokumentierte Chargenrückverfolgbarkeit vom HMWHDPE-Rohstoffeintrag bis zur Endkontrolle vor der Containerverladung.",
      meta: "Qualitätsprozess",
    },
    {
      title: "ASTM G154 UV-Prüfreferenz",
      description:
        "Beschleunigte UV-Bewitterungsmethode zur Bewertung der UV15-Stabilisierung bei intensiver Sonneneinstrahlung.",
      meta: "UV-Beständigkeit",
    },
    {
      title: "ASTM B117 Salzsprühnebel-Referenz",
      description:
        "Korrosionsprüfmethode für 316L-Festmacherklampen, Seitenschrauben und marine Verankerungselemente.",
      meta: "Korrosionsschutz",
    },
    {
      title: "ISO 1183 & ISO 1133 Polymerprüfung",
      description:
        "Standardisierte Dichte- und Schmelzindexprüfung für konstante mechanische Eigenschaften des HMWHDPE-Neugranulats.",
      meta: "Werkstoffprüfung",
    },
    {
      title: "RoHS- & REACH-Konformität",
      description:
        "Schwermetallfreie Neuwarenrezeptur geeignet für Trinkwasserspeicher, Binnenseen und den europäischen Markt.",
      meta: "Umweltkonformität",
    },
    {
      title: "Unabhängige Versandprüfung auf Wunsch",
      description:
        "Projektbezogene Abnahmeprüfungen durch unabhängige Prüfstellen für Maße, Gewicht und Belastung sind auf Anfrage möglich.",
      meta: "Projektbezogen",
    },
  ],
}

export function CertificatesView({ locale }: { locale: Locale }) {
  const s = getMessages(locale).subPages
  const m = getMessages(locale)
  const certs = STANDARDS_ITEMS[locale]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.certsEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.certsHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.certsDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Modular Floating Docks
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              FPV O&M Modular Floating Walkway FW-500
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/mooring-cleat-anchor-kit-mc500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              316L Mooring Cleat & Anchor Kit MC-500
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certs.map((cert) => (
            <div key={cert.title} className="glass-card p-6 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Award size={22} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-base mb-2">{cert.title}</h2>
              <p className="text-sm text-white/55 leading-relaxed mb-4 flex-1">{cert.description}</p>
              {cert.meta && (
                <span className="self-start text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary">
                  {cert.meta}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="text-white/55 leading-relaxed max-w-5xl mx-auto text-center mt-16">
          These standards apply to every dock system we ship. The ISO 9001 process reference covers the
          {" "}
          <Link href={localePath(locale, "/products/floating-docks")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            Modular Floating Docks
          </Link>
          {" "}
          and the
          {" "}
          <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            FPV O&M Walkway FW-500
          </Link>
          {" "}
          line, the ASTM G154 UV weathering protocol is the basis of the UV15 warranty, and the ASTM B117 salt-spray benchmark governs the
          {" "}
          <Link href={localePath(locale, "/products/mooring-cleat-anchor-kit-mc500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            316L Mooring Cleat &amp; Anchor Kit MC-500
          </Link>
          {" "}
          and other marine hardware. If your project requires a specific certificate pack, request it through our
          {" "}
          <Link href={localePath(locale, "/contact")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
            contact page
          </Link>
          .
        </p>
      </div>
    </div>
  )
}

export function ResourcesView({ locale }: { locale: Locale }) {
  const m = getMessages(locale)
  const s = m.subPages

  const cards = [
    {
      icon: <Calculator size={24} aria-hidden="true" />,
      title: m.calculator.heading,
      description: m.calculator.description,
      href: localePath(locale, "/resources/calculator"),
    },
    {
      icon: <Sun size={24} aria-hidden="true" />,
      title: m.nav.sub.fpvWalkways,
      description: m.coreSolutions.cards[0].description,
      href: localePath(locale, "/products/fpv-om-walkway-fw500"),
    },
    {
      icon: <Ship size={24} aria-hidden="true" />,
      title: m.nav.sub.workboatDocks,
      description: m.coreSolutions.cards[1].description,
      href: localePath(locale, "/products/workboat-berthing-dock-wb700"),
    },
    {
      icon: <BookOpen size={24} aria-hidden="true" />,
      title: s.blogHeading,
      description: s.blogDesc,
      href: localePath(locale, "/blog"),
    },
    {
      icon: <Wrench size={24} aria-hidden="true" />,
      title: m.contactPage.heading,
      description: m.contactPage.description,
      href: localePath(locale, "/contact"),
    },
  ]

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-4">
            {s.resourcesEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{s.resourcesHeading}</h1>
          <p className="mt-4 text-white/55 max-w-2xl mx-auto">
            {s.resourcesDesc}
            {" "}
            {m.internalLinks.exploreSystems}
            <Link href={localePath(locale, "/products/fpv-om-walkway-fw500")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              FPV O&M Modular Floating Walkway FW-500
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/workboat-berthing-dock-wb700")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              Commercial Workboat Floating Dock WB-700
            </Link>
            ,{" "}
            <Link href={localePath(locale, "/products/standard-modular-pontoon-pp5050")} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">
              HDPE Modular Pontoon Cube PP-5050
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {cards.map((res) => (
            <Link
              key={res.href}
              href={res.href}
              className="glass-card p-6 h-full flex flex-col group spotlight-container"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                {res.icon}
              </div>
              <h2 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">
                {res.title}
              </h2>
              <p className="text-sm text-white/55 leading-relaxed flex-1">{res.description}</p>
              <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span>{m.coreSolutions.explore}</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function LegalView({ locale, kind }: { locale: Locale; kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy"
  const titles: Record<Locale, { privacy: string; terms: string; updated: string }> = {
    en: { privacy: "Privacy Policy", terms: "Terms of Service", updated: "Last updated: December 2026" },
    es: { privacy: "Política de Privacidad", terms: "Términos de Servicio", updated: "Última actualización: diciembre de 2026" },
    fr: { privacy: "Politique de Confidentialité", terms: "Conditions d'Utilisation", updated: "Dernière mise à jour\u202f: décembre 2026" },
    de: { privacy: "Datenschutzhinweise", terms: "Nutzungsbedingungen", updated: "Stand: Dezember 2026" },
  }

  const sections: Record<Locale, { h: string; p: string }[]> = isPrivacy
    ? {
        en: [
          {
            h: "1. Business Inquiry Data",
            p: "When you request a quotation or technical datasheet on 100pontoon.com, we collect only the contact details and project parameters you voluntarily submit (name, business email, organization, phone/WhatsApp, and dock/FPV specifications).",
          },
          {
            h: "2. Purpose of Processing",
            p: "Submitted details are used exclusively to prepare engineering Bills of Materials, mooring guidance, and CIF/FOB quotations. We do not sell or rent client contact data to third parties.",
          },
          {
            h: "3. Data Contact",
            p: `To update or delete inquiry records, contact our team at ${siteConfig.contact.email} or via WhatsApp at ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        es: [
          {
            h: "1. Datos de Solicitudes Comerciales",
            p: "Cuando usted solicita una cotización o ficha técnica en 100pontoon.com, recopilamos únicamente los datos de contacto y parámetros del proyecto enviados voluntariamente.",
          },
          {
            h: "2. Finalidad del Tratamiento",
            p: "La información se utiliza exclusivamente para preparar listas de materiales, orientación de fondeo y presupuestos CIF/FOB. No vendemos ni cedemos datos a terceros.",
          },
          {
            h: "3. Contacto de Privacidad",
            p: `Para actualizar o eliminar sus registros de consulta, escríbanos a ${siteConfig.contact.email} o por WhatsApp al ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        fr: [
          {
            h: "1. Données des Demandes Professionnelles",
            p: "Lorsque vous demandez un devis ou une fiche technique sur 100pontoon.com, nous collectons uniquement les coordonnées et paramètres de projet transmis volontairement.",
          },
          {
            h: "2. Finalité du Traitement",
            p: "Ces informations servent exclusivement à établir vos nomenclatures techniques, conseils d'ancrage et devis CIF/FOB. Nous ne vendons ni ne cédons vos données à des tiers.",
          },
          {
            h: "3. Contact Données Personnelles",
            p: `Pour modifier ou supprimer vos données, contactez notre équipe à ${siteConfig.contact.email} ou sur WhatsApp au ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        de: [
          {
            h: "1. Verarbeitung geschäftlicher Anfragedaten",
            p: "Wenn Sie über 100pontoon.com ein Angebot oder Datenblatt anfordern, erfassen wir ausschließlich die von Ihnen übermittelten Kontaktdaten und Projektparameter.",
          },
          {
            h: "2. Verwendungszweck",
            p: "Ihre Angaben dienen ausschließlich zur Erstellung von Stücklisten, Verankerungshinweisen und CIF/FOB-Projektangeboten. Eine Weitergabe zu Werbezwecken an Dritte findet nicht statt.",
          },
          {
            h: "3. Kontakt für Datenschutzanfragen",
            p: `Für Auskunfts- oder Löschungsanfragen erreichen Sie uns unter ${siteConfig.contact.email} oder per WhatsApp unter ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
      }
    : {
        en: [
          {
            h: "1. Technical Information Scope",
            p: "Buoyancy ratings, calculator outputs, and dimensional specifications published on 100pontoon.com are for preliminary engineering evaluation. Binding project parameters are confirmed in the signed quotation.",
          },
          {
            h: "2. Site-Specific Mooring Design",
            p: "Final anchoring and mooring layouts must account for local bathymetry, wind velocity, current, and wave fetch confirmed during engineering review.",
          },
          {
            h: "3. Direct Contact",
            p: `Questions regarding these terms may be sent to ${siteConfig.contact.email} or WhatsApp ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        es: [
          {
            h: "1. Alcance de la Información Técnica",
            p: "Los valores de flotabilidad y resultados de la calculadora en 100pontoon.com tienen carácter de referencia preliminar. Las especificaciones vinculantes se confirman en la oferta formal.",
          },
          {
            h: "2. Diseño de Fondeo por Emplazamiento",
            p: "El sistema de anclaje final debe adaptarse a la batimetría, viento, corriente y oleaje específicos de cada emplazamiento.",
          },
          {
            h: "3. Contacto Directo",
            p: `Para consultas sobre estas condiciones, escriba a ${siteConfig.contact.email} o por WhatsApp al ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        fr: [
          {
            h: "1. Portée des Données Techniques",
            p: "Les valeurs de flottabilité et résultats du calculateur sur 100pontoon.com servent au pré-dimensionnement. Les spécifications contractuelles sont confirmées dans le devis officiel.",
          },
          {
            h: "2. Étude d'Ancrage Spécifique au Site",
            p: "L'ancrage définitif doit intégrer la bathymétrie, le vent, le courant et la houle propres à votre site.",
          },
          {
            h: "3. Contact Direct",
            p: `Pour toute question relative à ces conditions, contactez ${siteConfig.contact.email} ou WhatsApp ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
        de: [
          {
            h: "1. Geltungsbereich technischer Angaben",
            p: "Auftriebswerte, Rechnerergebnisse und Maßangaben auf 100pontoon.com dienen der Vorauslegung. Verbindliche Leistungsdaten werden im schriftlichen Projektangebot bestätigt.",
          },
          {
            h: "2. Standortbezogene Verankerungsplanung",
            p: "Die endgültige Verankerungsauslegung richtet sich nach Wassertiefe, Bodenbeschaffenheit, Windlasten und Wellenbedingungen am Einsatzort.",
          },
          {
            h: "3. Direkter Kontakt",
            p: `Bei Fragen zu diesen Bedingungen wenden Sie sich bitte an ${siteConfig.contact.email} oder per WhatsApp an ${siteConfig.contact.whatsappDisplay}.`,
          },
        ],
      }

  const heading = isPrivacy ? titles[locale].privacy : titles[locale].terms

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{heading}</h1>
        <p className="text-xs text-white/40 mb-10">{titles[locale].updated}</p>
        <div className="space-y-8 text-sm text-white/65 leading-relaxed">
          {sections[locale].map((sec) => (
            <section key={sec.h}>
              <h2 className="text-lg font-semibold text-white mb-2">{sec.h}</h2>
              <p>{sec.p}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
