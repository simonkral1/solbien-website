"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "EN" | "CS"

interface LanguageContextType {
  mounted: boolean
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>("EN")
  const [mounted, setMounted] = useState(false)

  // Load language preference from localStorage on client side
  useEffect(() => {
    setMounted(true)
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "EN" || savedLanguage === "CS")) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language preference to localStorage when it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("language", language)
    }
  }, [language, mounted])

  // Translation function
  const t = (key: string): string => {
    return translations[language][key] || translations["EN"][key] || key
  }

  return <LanguageContext.Provider value={{ mounted, language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

// Render the requested language immediately, including navigation, on shareable project links.
export function PageLanguageProvider({ requested, onSelect, children }: {
  requested?: Language
  onSelect: (language: Language) => void
  children: ReactNode
}) {
  const site = useLanguage()
  const { mounted, setLanguage } = site
  useEffect(() => {
    if (mounted && requested) setLanguage(requested)
  }, [mounted, requested, setLanguage])

  const language = requested ?? site.language
  const t = (key: string) => translations[language][key] || translations.EN[key] || key
  return (
    <LanguageContext.Provider value={{ mounted, language, setLanguage: onSelect, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// Translations object
const translations: Record<Language, Record<string, string>> = {
EN: {
    "eu.projects": "EU-funded projects",
    "eu.about": "With support from the European Union, SOLBIEN a.s. presented its EWA, BIOCON, BIOS and BEWABOX technologies at IFAT 2026 in Munich and WETEX 2026 in Dubai.",
    "eu.detail": "Marketing SOLBIEN a.s. – project objective and results",

    // Header
    phone: "+420 605 902 903",
    email: "info@solbien.com",

    // IFAT Banner
    "ifat.title": "Come See Us at IFAT Munich!",
    "ifat.date": "May 4-7, 2026",
    "ifat.stand": "Stand",
    "ifat.outside": "Outside Area",
  
    // Navigation
    products: "Products",
    solutions: "Solutions",
    implementations: "Implementations",
    about: "About",
    contacts: "Contacts",

    // Home page
    "hero.title": "Turning Today's Waste Into Tomorrow's Resources",
    "hero.subtitle":
      "We transform biodegradable waste into sustainable resources, contributing to soil fertility, water protection, biodiversity, and circular economy goals.",
    "hero.cta": "Discover Our Solutions",

    "core.title": "Our Core Technology",
    "core.aerobic.title": "Advanced Aerobic Fermentation",
    "core.aerobic.text1":
      "At Solbien, we specialize in developing innovative technologies to efficiently and sustainably process organic and biodegradable waste.",
    "core.aerobic.highlight": "Our state-of-the-art aerobic fermenters rapidly hygienize waste within just a few hours",
    "core.aerobic.text2":
      "Converting bio-waste into valuable substrates (soil improvers). Once processed, these materials no longer require handling as waste and become valuable products suitable for agricultural use, land reclamation, or as biofuel.",

    "core.municipal.title": "Municipal Waste Processing",
    "core.municipal.text1":
      "Our technology effectively processes the municipal waste undersize fraction from municipal waste sorting facilities.",
    "core.municipal.highlight":
      "This municipal waste undersize fraction typically contains up to 50% biodegradable waste, mixed plastics, and other combustible materials",
    "core.municipal.text2":
      "By rapidly sanitizing this fraction, we transform it into an energy-rich fuel suitable for efficient energy recovery, further enhancing waste-to-energy solutions and supporting sustainable resource management.",

    "why.title": "Why Choose Solbien Technologies?",
    "why.subtitle":
      "We turn biodegradable waste into sustainable resources, contributing to soil fertility, water protection, biodiversity, and circular economy goals.",

    "feature.eco.title": "Natural & Eco-Friendly Process",
    "feature.eco.desc":
      "Increases temperature naturally while minimizing greenhouse gas emissions and supporting climate protection",

    "feature.quality.title": "Certified Quality",
    "feature.quality.desc": "Complies with Regulation (EC) No. 1069/2009, ensuring the highest standards of safety",

    "feature.cost.title": "Cost Efficiency",
    "feature.cost.desc": "Reduces transportation and disposal costs significantly with energy-efficient operation",

    "feature.rapid.title": "Rapid Processing",
    "feature.rapid.desc":
      "Our aerobic fermentation technology drastically reduces processing time, improving efficiency and productivity.",

    "feature.sanitization.title": "Effective Sanitization",
    "feature.sanitization.desc":
      "Operating at temperatures up to 80°C through natural fermentation, our systems safely eliminate harmful pathogens, bacteria, viruses, and weed seeds, ensuring complete sanitization of all processed materials.",

    "waste.title": "Types of Waste We Can Process",

    "waste.food": "Food Waste (restaurants, canteens, catering facilities)",
    "waste.agricultural": "Agricultural Waste (crop residues, livestock manure, organic farm waste)",
    "waste.green": "Green Waste (garden waste, grass clippings, leaves, branches)",
    "waste.industrial": "Industrial Organic Waste (food processing industry waste, slaughterhouse waste)",
    "waste.municipal": "Municipal waste undersize fraction from Municipal Waste Sorting Facilities",
    "waste.biodegradable": "Biodegradable Components of Municipal Solid Waste",
    "waste.wood": "Wood and Paper Industry Waste",
    "waste.supermarket": "Organic Waste from Supermarkets and Retailers",
    "waste.compostable": "Compostable Packaging Materials and Textiles",

    "products.title": "Our Products",

    "biokon.title": "Aerobic Fermenter BIOCON",
    "biokon.subtitle":
      "Indicative throughput approx. 1,000 t/year (29 m³ working volume), depending on batch mass, cycle time and operating days. For local treatment of suitable biodegradable waste.",
    "biokon.feature1": "Optional off-grid operation with photovoltaic panels and batteries",
    "biokon.feature2": "Enclosed aerobic batch treatment with controlled aeration",
    "biokon.feature3": "Mobile hook-lift compatible container unit",
    "biokon.feature4": "Automatic process control and continuous temperature monitoring",
    "biokon.cta": "Learn More About BIOCON",
    "biokon.description":
      "BIOCON is a mobile, enclosed aerobic batch fermenter with a 29 m³ working volume. It is compatible with hook-lift trucks and can be equipped with an optional photovoltaic and battery system for off-grid operation.",
    "ewa.title": "Aerobic Fermenter EWA",
    "ewa.subtitle":
      "Indicative processing capacity approx. 1,500 t/year (36 m³ functional volume), depending on batch mass, cycle time and operating days. Suitable feedstocks and treatment conditions are assessed for each application.",
    "ewa.feature1": "Possibility of worldwide transport (modified ISO container 40 feet High Cube)",
    "ewa.feature2": "Simple plug and play installation",
    "ewa.feature3": "BAT technology, best on the market thanks to protected internal layering technology",
    "ewa.feature4": "EU ETV verification of EWA 2020 sanitization under specified conditions",
    "ewa.cta": "Learn More About EWA",
    "ewa.description":
      "EWA is an enclosed aerobic batch fermenter in a modified ISO container. The EU ETV verification applies specifically to EWA 2020 sanitization performance for selected Category 2 and Category 3 animal by-products under the specified operating conditions.",
    "bios.title": "BIOS – Vertical Reactor Concept",
    "bios.subtitle":
      "Development-stage vertical reactor concept for continuous aerobic treatment and drying of biodegradable waste and organic-rich municipal solid waste (MSW) fines.",
    "bios.feature1": "Designed for integration into treatment lines",
    "bios.feature1.desc": "Proposed conveyor feeding from above and controlled discharge at the base connect BIOS to the treatment line.",
    "bios.feature2": "Continuous aerobic treatment concept",
    "bios.feature2.desc": "The proposed design combines controlled aeration and downward material movement; performance requires prototype validation.",
    "bios.feature3": "Main reactor footprint 5 × 5 m",
    "bios.feature3.desc": "The footprint applies to the main reactor only, excluding the discharge conveyor, other equipment and site area.",
    "bios.feature4": "Drying with external heat",
    "bios.feature4.desc": "Drying requires an external heat supply. Outlet moisture depends on feedstock, available heat and residence time.",
    "bios.cta": "Learn More About BIOS",
    "bios.description":
      "BIOS is a development-stage vertical continuous reactor concept for large waste operators. Working volumes, annual throughput targets and sanitization performance require validation.",
    "bios.stage_notice": "Design targets pending prototype validation",
    "bios.hero_caption": "BIOS 80 — concept visualization, 9.5 m high, 80 m³ working volume",
    "bios.specs.working_volume": "Working volume",
    "bios.specs.height": "Height",
    "bios.specs.footprint": "Main reactor footprint",
    "bios.specs.throughput": "Target annual throughput",
    "bios.specs.bios50": "10,000 t/year",
    "bios.specs.bios80": "16,000 t/year",
    "bios.specs.bios100": "20,000 t/year",
    "bios.specs.note": "The 5 × 5 m footprint excludes the discharge conveyor. Actual throughput depends on feedstock, residence time and process configuration.",
    "bios.process_note": "Aerobic sanitization requires validated temperature and holding time for each waste stream; drying requires an external heat source.",

    "cta.title": "Let's Clean the Planet Together",
    "cta.subtitle":
      "Join us in our mission to create a more sustainable future through innovative ecological solutions.",
    "cta.button": "Contact Us Today",

    // Footer
    "footer.description":
      "Solutions for Bio Energy. Transforming waste into ecological solutions for a cleaner planet.",
    "footer.quicklinks": "Quick Links",
    "footer.contactus": "Contact Us",
    "footer.copyright": "© 2024 Solbien. All rights reserved.",

    // Back to home
    "back.home": "Back to Home",

    // Common buttons
    "button.learnmore": "Learn More",
    "button.contactus": "Contact Us",
    "button.exploreproducts": "Explore Our Products",

    // About page
    "about.title": "About Us",
    "about.subtitle": "Learn about our mission, vision, and commitment to sustainable waste management",
    "about.vision.title": "From Local Solutions to a Sustainable and Decarbonized Future",
    "about.team.title": "Our Team",
    "about.cta.title": "Join Us in Creating a Sustainable Future",
    "about.cta.subtitle":
      "Discover how our innovative solutions can help you transform waste into valuable resources while contributing to a cleaner planet.",
    "about.vision.paragraph1":
      "We firmly believe that addressing global environmental challenges begins at the local level. Our mission is to efficiently transform biodegradable waste into hygienically stabilized products, safely and sustainably usable in agriculture or energy production. By doing this, we directly contribute to mitigating the greenhouse effect and decarbonizing society, replacing fossil fuels and chemical fertilizers with natural alternatives.",
    "about.vision.paragraph2":
      "From the outset, our goal has been to develop technologies that are not only globally applicable but also environmentally friendly and supportive of sustainability. We specialize in designing and manufacturing innovative aerobic fermentation systems and drying technologies, emphasizing low energy consumption and renewable energy sources, such as photovoltaic systems, enabling operation even in remote, off-grid locations.",
    "about.vision.paragraph3":
      "Our patented technologies—BIOKON, EWA, BIOS, and BEWA—offer scalable solutions ranging from small local units to high-capacity facilities, flexibly meeting the diverse needs of regions and communities. Thanks to advanced control of the aerobic fermentation process, we can quickly and safely transform bio-waste into valuable compost and biofuel. This approach supports a circular economy by returning nutrients to the soil, helps municipalities, cities, and businesses effectively utilize waste materials, and positively impacts landscape biodiversity.",
    "about.vision.paragraph4":
      "Our vision is a world in which every local step leads to significant global change—toward cleaner air, healthier soil, societal decarbonization, and a sustainable future.",

    // CEO titles
    "team.ceo": "Chief Executive Officer (CEO)",
    "team.sales": "Sales Director",
    "team.technical": "Technical Director, Head of R&D",
    "team.environmental": "Environmental Project Manager",

    // Contact page
    "contact.title": "Contacts",
    "contact.subtitle": "Get in touch with our team to learn more about our products and solutions",
    "contact.address": "Address",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.person": "Contact Person",
    "contact.salesmanager": "Sales Manager",

    // Products page
    "products.page.title": "Our Products",
    "products.page.subtitle":
      "Discover our range of ecological aerobic fermenters designed for efficient biowaste processing",
    "products.cta.title": "Find the Right Solution for Your Needs",
    "products.cta.subtitle":
      "Not sure which product is right for you? Contact our team for expert advice tailored to your specific requirements.",

    // Solutions page
    "solutions.title": "Our Solutions",
    "solutions.subtitle": "Discover how our innovative aerobic fermenters can transform your waste management process",
    "solutions.intro.title": "Ecological Processing of Biodegradable Waste Using Aerobic Fermentation Technology",
    "solutions.overview.title": "Complete Waste Management Solutions",
    "solutions.overview.subtitle": "We offer comprehensive solutions for various waste management challenges",

    "solutions.municipal.title": "Municipal Waste Management",
    "solutions.municipal.desc":
      "Our solutions are ideal for municipalities looking to efficiently process biodegradable waste from residential areas, parks, and public spaces. The BIOKON and EWA fermenters can be easily integrated into existing waste management systems.",

    "solutions.highcapacity.title": "High-Capacity Solutions for Waste Processing",
    "solutions.highcapacity.desc":
      "Our BIOS fermenter is designed for industrial operations processing large volumes of biodegradable waste or the municipal waste undersize fraction from municipal waste sorting. Through rapid sanitization, we transform this material into energy-rich fuel suitable for efficient energy recovery.",

    "solutions.wastewater.title": "Wastewater Treatment Plants",
    "solutions.wastewater.desc":
      "Our EWA fermenter is specifically designed to handle sludge from wastewater treatment plants, providing an efficient and environmentally friendly solution for this challenging waste stream.",

    "solutions.agricultural.title": "Agricultural Applications",
    "solutions.agricultural.desc":
      "For farms and agricultural operations, our fermenters provide an excellent solution for managing animal waste, crop residues, and other agricultural by-products.",

    "solutions.process.title": "Our Process",
    "solutions.process.subtitle": "How our aerobic fermentation technology transforms waste into valuable resources",

    "solutions.step1.title": "Collection & Loading",
    "solutions.step1.desc":
      "Biodegradable waste is collected and loaded into the fermenter using standard equipment like front loaders.",

    "solutions.step2.title": "Aerobic Fermentation",
    "solutions.step2.desc":
      "The controlled fermentation process begins, with temperatures rising naturally to 70-80°C, eliminating pathogens.",

    "solutions.step3.title": "Monitoring & Control",
    "solutions.step3.desc":
      "Our automated systems monitor and control the process, ensuring optimal conditions for efficient fermentation.",

    "solutions.step4.title": "Unloading & Use",
    "solutions.step4.desc":
      "After 48-72 hours, the sanitized material is unloaded, ready for use as soil improver or further processing.",

    "solutions.applications.title": "Applications",
    "solutions.applications.subtitle": "Our technology can be applied to various waste streams and industries",

    "solutions.endproducts.title": "End Products",
    "solutions.endproducts.subtitle": "Our fermentation process creates valuable outputs from what was once waste",

    "solutions.soil.title": "Soil Improver",
    "solutions.biomass.title": "Biomass Fuel",

    "solutions.cta.title": "Ready to Transform Your Waste Management?",
    "solutions.cta.subtitle":
      "Contact us today to discuss how our solutions can address your specific waste management challenges.",

    // Implementations page
    "implementations.title": "Implementations",
    "implementations.subtitle": "Explore our successful projects and implementations around the world",
    "implementations.ewa.title": "EWA Aerobic Fermentor",
    "implementations.installations": "successful installations in",
    "implementations.countries": "countries",

    "implementations.waste": "Waste",
    "implementations.product": "Product",

    "implementations.cta.title": "Ready to Join Our Success Stories?",
    "implementations.cta.subtitle":
      "Contact us today to discuss how our solutions can address your specific waste management challenges.",

    // Product detail pages
    "product.advantages": "Main Advantages",
    "product.technical": "Technical Information",
    "product.optional": "Optional Features",

    // AFR page
    "afr.title": "Alternative Fuel Recovery",
    "afr.subtitle": "Coming soon - This page is under development",
    "afr.message":
      "We're currently updating our Alternative Fuel Recovery information. Please check back soon for details about our AFR solutions, or contact us directly for more information.",
    "afr.contact": "Contact Us for Information",

    // BIOKON optional features
    "biokon.optional.photovoltaic":
      "An optional photovoltaic and battery system can enable off-grid operation when available sunlight and stored energy are sufficient.",
    "biokon.optional.preheating":
      "Optional feedstock preheating supports process start-up; sanitization requires documented temperature and holding time for the applicable treatment.",
    "biokon.optional.biofilter":
      "The fermenter can be equipped with an integrated Biofilter for enhanced environmental performance.",
    "biokon.optional.customizable":
      "The parameters of the solution can be modified according to customer requirements for fermenter operation according to the installation location and seasons.",
    "biokon.optional.title.photovoltaic": "Photovoltaic System",
    "biokon.optional.title.preheating": "Batch Preheating",
    "biokon.optional.title.biofilter": "Integrated Biofilter",
    "biokon.optional.title.customizable": "Customizable Parameters",

    // BIOKON specifications
    "biokon.specs.capacity": "Working volume",
    "biokon.specs.weight": "Weight",
    "biokon.specs.max_batch_weight": "Maximum batch weight",
    "biokon.specs.length": "Length",
    "biokon.specs.width": "Width",
    "biokon.specs.height": "Height",
    "biokon.specs.power_supply": "Power supply",
    "biokon.specs.power_consumption_standby": "Power consumption - standby mode",
    "biokon.specs.power_consumption_aeration": "Power consumption during aeration",
    "biokon.specs.power_consumption_preheating": "Power consumption - with optional batch preheating",
    "biokon.specs.frame_hook_lift": "Frame and hook lift",
    "biokon.specs.frame_hook_lift_value": "Hook-lift truck compatible; confirm hook and projections in the ordered configuration drawing",
    "biokon.specs.processing_capacity": "Indicative throughput",
    "biokon.specs.throughput_value": "Approx. 1,000 t/year",
    "biokon.specs.throughput_note": "Batch mass, cycle time and operating days",

    // EWA specifications
    "ewa.specs.functional_volume": "Functional internal volume",
    "ewa.specs.processing_capacity": "Processing capacity",
    "ewa.specs.capacity_value": "Approx. 1,500 t/year",
    "ewa.specs.capacity_note": "Depends on batch mass, cycle time and operating days",
    "ewa.specs.container_type": "Container type",
    "ewa.specs.container_type_value": "Modified ISO 40 feet High Cube",
    "ewa.specs.length": "Length",
    "ewa.specs.width": "Width",
    "ewa.specs.height": "Height",
    "ewa.specs.power_supply": "Power supply",
    "ewa.specs.power_consumption_standby": "Power consumption - standby mode",
    "ewa.specs.power_consumption_operation": "Power consumption during operation",
    "ewa.specs.sanitization_temperature": "Sanitization temperature",
    "ewa.specs.sanitization_temperature_value": "Up to 80°C",
    "ewa.specs.process_duration": "Process duration",
    "ewa.specs.hours": "hours",
    "ewa.specs.certifications": "EU ETV verification",
    "ewa.specs.certifications_value": "EWA 2020: sanitization of selected Category 2/3 animal by-products under specified conditions. Certificate VN20160014, issued 29 January 2021.",

    // Download brochure
    "product.download.brochure": "Download Brochure",

    // BEWABOX
    "bewabox.title": "BEWABOX Tunnel Fermenter",
    "bewabox.subtitle": "Enclosed reinforced-concrete tunnel fermenter for aerobic fermentation and biological stabilization of MSW fines, biowaste, sewage sludge and other biodegradable waste streams.",
    "bewabox.feature1.title": "No In-Reactor Turning",
    "bewabox.feature1.desc": "Biological stabilization without mechanical turning inside the reactor, reducing operational complexity and internal material handling.",
    "bewabox.feature2.title": "Protected Floor Aeration",
    "bewabox.feature2.desc": "Protected floor air outlets are accessible through removable, chemically resistant covers for inspection and cleaning.",
    "bewabox.feature3.title": "Scalable Configuration",
    "bewabox.feature3.desc": "Multiple tunnel boxes can be installed side by side to match the required site capacity.",
    "bewabox.technology.title": "Technology Description",
    "bewabox.technology.desc1": "BEWABOX treats MSW sorting fines, biodegradable waste and suitable sludge mixtures in an enclosed reinforced-concrete batch tunnel. Floor aeration supplies air without mechanical turning. Depending on the input and project conditions, it supports stabilization or drying.",
    "bewabox.technology.desc2": "Civil works can be carried out by a local contractor. SOLBIEN can supply the floor aeration system, instrumentation and automation for monitoring, process data logging and remote diagnostics. Exhaust air can be treated in a suitably designed biofilter.",
    "bewabox.applications.title": "Typical Applications",
    "bewabox.app1": "Stabilization of MSW fines / municipal waste undersize fraction",
    "bewabox.app2": "Biological stabilization before landfilling or further handling",
    "bewabox.app3": "Treatment of biodegradable municipal waste",
    "bewabox.app4": "Sewage sludge and sludge-based mixtures",
    "bewabox.app5": "Drying or preparation of material for RDF / SRF production",
    "bewabox.app6": "Large municipal and regional waste treatment facilities",
    "bewabox.specs.capacity": "Indicative annual throughput per reference tunnel",
    "bewabox.specs.capacity_value": "Approx. 4,400 t/year",
    "bewabox.specs.capacity_note": "192 t/batch × 23 batches/year = 4,416 t/year",
    "bewabox.specs.reference_tunnel": "Reference tunnel (W × L × H)",
    "bewabox.specs.batch_mass": "Batch mass",
    "bewabox.specs.batches": "Annual batches",
    "bewabox.specs.batches_value": "Approx. 23",
    "bewabox.specs.duration": "Typical treatment time",
    "bewabox.specs.duration_value": "Approx. 15 days",
    "bewabox.specs.fan": "Aeration fan",
    "bewabox.specs.fan_value": "Approx. 2.5 kW (aeration only)",
    "bewabox.specs.process": "Process type",
    "bewabox.specs.process_value": "Batch tunnel process",
    "bewabox.specs.best_fit": "Best fit",
    "bewabox.specs.best_fit_value": "MSW fines & large-scale sites",
    "bewabox.specs.construction": "Construction",
    "bewabox.specs.construction_value": "Reinforced concrete",
    "bewabox.specs.aeration": "Aeration system",
    "bewabox.specs.aeration_value": "Protected floor outlets, removable covers",
    "bewabox.specs.scalability": "Scalability",
    "bewabox.specs.scalability_value": "Multiple boxes side by side",
    "bewabox.cta": "Learn More About BEWABOX",
    "bewabox.description": "BEWABOX is an enclosed reinforced-concrete tunnel fermenter for aerobic fermentation and biological stabilization of MSW fines, biowaste, sewage sludge and other biodegradable waste streams.",
  },
CS: {
    "eu.projects": "Projekty podpořené EU",
    "eu.about": "S podporou Evropské unie představila společnost SOLBIEN a.s. technologie EWA, BIOCON, BIOS a BEWABOX na veletrzích IFAT 2026 v Mnichově a WETEX 2026 v Dubaji.",
    "eu.detail": "Marketing SOLBIEN a.s. – cíl a výsledky projektu",

    // Header
    phone: "+420 605 902 903",
    email: "info@solbien.com",

    // IFAT Banner
    "ifat.title": "Navstivte nas na IFAT Mnichov!",
    "ifat.date": "4-7. kvetna 2026",
    "ifat.stand": "Stanek",
    "ifat.outside": "Venkovni plocha",
  
    // Navigation
    products: "Produkty",
    solutions: "Řešení",
    implementations: "Realizace",
    about: "O nás",
    contacts: "Kontakty",

    // Home page
    "hero.title": "Přeměňujeme dnešní odpad na zdroje budoucnosti",
    "hero.subtitle":
      "Transformujeme biologicky rozložitelný odpad na udržitelné zdroje, přispíváme k úrodnosti půdy, ochraně vod, biodiverzitě a cílům cirkulární ekonomiky.",
    "hero.cta": "Objevte naše řešení",

    "core.title": "Naše klíčová technologie",
    "core.aerobic.title": "Pokročilá aerobní fermentace",
    "core.aerobic.text1":
      "Ve společnosti Solbien se specializujeme na vývoj inovativních technologií pro efektivní a udržitelné zpracování organického a biologicky rozložitelného odpadu.",
    "core.aerobic.highlight": "Naše špičkové aerobní fermentory rychle hygienizují odpad během pouhých několika hodin",
    "core.aerobic.text2":
      "Přeměňujeme bioodpad na hodnotné substráty (zlepšovače půdy). Po zpracování již tyto materiály nevyžadují nakládání jako s odpadem a stávají se cennými produkty vhodnými pro zemědělské využití, rekultivaci půdy nebo jako biopalivo.",

    "core.municipal.title": "Zpracování komunálního odpadu",
    "core.municipal.text1":
      "Naše technologie efektivně zpracovává podsítnou frakci komunálního odpadu z třídicích linek.",
    "core.municipal.highlight":
      "Tato podsítná frakce komunálního odpadu obvykle obsahuje až 50 % biologicky rozložitelného odpadu, směsných plastů a dalších hořlavých materiálů",
    "core.municipal.text2":
      "Rychlou hygienizací této frakce ji přeměňujeme na energeticky bohaté palivo vhodné pro efektivní energetické využití, čímž dále posilujeme řešení pro energetické využití odpadu a podporujeme udržitelné hospodaření se zdroji.",

    "why.title": "Proč zvolit technologie Solbien?",
    "why.subtitle":
      "Přeměňujeme biologicky rozložitelný odpad na udržitelné zdroje, přispíváme k úrodnosti půdy, ochraně vod, biodiverzitě a cílům cirkulární ekonomiky.",

    "feature.eco.title": "Přírodní a ekologický proces",
    "feature.eco.desc":
      "Přirozeně zvyšuje teplotu a minimalizuje emise skleníkových plynů, čímž podporuje ochranu klimatu",

    "feature.quality.title": "Certifikovaná kvalita",
    "feature.quality.desc": "Splňuje požadavky nařízení (ES) č. 1069/2009, zajišťující nejvyšší standardy bezpečnosti",

    "feature.cost.title": "Nákladová efektivita",
    "feature.cost.desc": "Výrazně snižuje náklady na přepravu a likvidaci díky energeticky účinnému provozu",

    "feature.rapid.title": "Rychlé zpracování",
    "feature.rapid.desc":
      "Naše technologie aerobní fermentace výrazně zkracuje dobu zpracování, čímž zvyšuje efektivitu a produktivitu.",

    "feature.sanitization.title": "Účinná hygienizace",
    "feature.sanitization.desc":
      "Provoz při teplotách až 80 °C prostřednictvím přirozené fermentace bezpečně eliminuje škodlivé patogeny, bakterie, viry a semena plevelů, zajišťující kompletní hygienizaci všech zpracovávaných materiálů.",

    "waste.title": "Typy odpadu, které dokážeme zpracovat",

    "waste.food": "Potravinový odpad (restaurace, jídelny, cateringová zařízení)",
    "waste.agricultural": "Zemědělský odpad (zbytky plodin, hnůj hospodářských zvířat, organický odpad z farem)",
    "waste.green": "Zelený odpad (zahradní odpad, posečená tráva, listí, větve)",
    "waste.industrial": "Průmyslový organický odpad (odpad z potravinářského průmyslu, odpad z jatek)",
    "waste.municipal": "Podsítná frakce komunálního odpadu z třídicích linek komunálního odpadu",
    "waste.biodegradable": "Biologicky rozložitelné složky komunálního pevného odpadu",
    "waste.wood": "Odpad z dřevozpracujícího a papírenského průmyslu",
    "waste.supermarket": "Organický odpad ze supermarketů a maloobchodů",
    "waste.compostable": "Kompostovatelné obalové materiály a textilie",

    "products.title": "Naše produkty",

    "biokon.title": "Aerobní fermentor BIOKON / BIOCON",
    "biokon.subtitle":
      "Orientační kapacita přibližně 1 000 t/rok (pracovní objem 29 m³), podle hmotnosti vsázky, délky cyklu a počtu provozních dnů. Pro místní zpracování vhodného biologicky rozložitelného odpadu.",
    "biokon.feature1": "Volitelný ostrovní provoz s fotovoltaikou a bateriemi",
    "biokon.feature2": "Uzavřené dávkové aerobní zpracování s řízeným provzdušňováním",
    "biokon.feature3": "Mobilní kontejnerová jednotka pro hákový nosič",
    "biokon.feature4": "Automatické řízení procesu a průběžné měření teploty",
    "biokon.cta": "Více o BIOCONu",
    "biokon.description":
      "BIOKON (v anglických materiálech BIOCON) je mobilní uzavřený dávkový aerobní fermentor s pracovním objemem 29 m³. Je kompatibilní s hákovými nosiči a může být vybaven volitelnou fotovoltaikou a bateriemi pro ostrovní provoz.",
    "ewa.title": "Aerobní fermentor EWA",
    "ewa.subtitle":
      "Orientační kapacita přibližně 1 500 t/rok (funkční objem 36 m³), podle hmotnosti dávky, délky cyklu a počtu provozních dnů. Vhodnost vstupů a provozní podmínky se posuzují pro konkrétní použití.",
    "ewa.feature1": "Možnost celosvětové přepravy (upravený ISO kontejner 40 stop High Cube)",
    "ewa.feature2": "Jednoduchá instalace plug and play",
    "ewa.feature3": "BAT technologie, nejlepší na trhu díky chráněné technologii vnitřního vrstvení",
    "ewa.feature4": "EU ETV ověření hygienizace EWA 2020 za vymezených podmínek",
    "ewa.cta": "Více o EWA",
    "ewa.description":
      "EWA je uzavřený dávkový aerobní fermentor v upraveném ISO kontejneru. Ověření EU ETV se vztahuje konkrétně na hygienizační účinnost EWA 2020 u vybraných vedlejších živočišných produktů kategorií 2 a 3 za stanovených provozních podmínek.",
    "bios.title": "BIOS – koncept vertikálního reaktoru",
    "bios.subtitle":
      "Vývojový koncept vertikálního reaktoru pro kontinuální aerobní zpracování a sušení biologicky rozložitelných odpadů a organicky bohatých podsítných frakcí komunálního odpadu.",
    "bios.feature1": "Navržen pro integraci do zpracovatelských linek",
    "bios.feature1.desc": "Navržené plnění dopravníkem shora a řízené vyprazdňování dole umožňují propojení BIOS s technologickou linkou.",
    "bios.feature2": "Koncept kontinuálního aerobního procesu",
    "bios.feature2.desc": "Navržené řízené provzdušňování a pohyb materiálu dolů vyžadují ověření funkčnosti prototypem.",
    "bios.feature3": "Půdorys hlavního reaktoru 5 × 5 m",
    "bios.feature3.desc": "Rozměr platí pouze pro hlavní reaktor; nezahrnuje vyprazdňovací dopravník, další zařízení ani prostor stavby.",
    "bios.feature4": "Sušení s externím přívodem tepla",
    "bios.feature4.desc": "Sušení vyžaduje externí teplo. Výstupní vlhkost závisí na vstupu, dodaném teple a době zdržení.",
    "bios.cta": "Více o BIOSu",
    "bios.description":
      "BIOS je vývojový koncept vertikálního kontinuálního reaktoru pro velké provozovatele odpadového hospodářství. Pracovní objemy, cílové kapacity a hygienizační účinnost vyžadují ověření.",
    "bios.stage_notice": "Návrhové parametry čekají na ověření prototypem",
    "bios.hero_caption": "BIOS 80 – vizualizace konceptu, výška 9,5 m, pracovní objem 80 m³",
    "bios.specs.working_volume": "Pracovní objem",
    "bios.specs.height": "Výška",
    "bios.specs.footprint": "Půdorys hlavního reaktoru",
    "bios.specs.throughput": "Cílová roční kapacita",
    "bios.specs.bios50": "10 000 t/rok",
    "bios.specs.bios80": "16 000 t/rok",
    "bios.specs.bios100": "20 000 t/rok",
    "bios.specs.note": "Půdorys 5 × 5 m nezahrnuje vyprazdňovací dopravník. Skutečná kapacita závisí na vstupu, době zdržení a konfiguraci procesu.",
    "bios.process_note": "Hygienizace vyžaduje ověření předepsané teploty a doby jejího působení pro každý typ odpadu; sušení potřebuje vnější zdroj tepla.",

    "cta.title": "Pojďme společně čistit planetu",
    "cta.subtitle":
      "Připojte se k naší misi vytvářet udržitelnější budoucnost prostřednictvím inovativních ekologických řešení.",
    "cta.button": "Kontaktujte nás ještě dnes",

    // Footer
    "footer.description": "Řešení pro bio energii. Přeměňujeme odpad na ekologická řešení pro čistší planetu.",
    "footer.quicklinks": "Rychlé odkazy",
    "footer.contactus": "Kontaktujte nás",
    "footer.copyright": "© 2024 Solbien. Všechna práva vyhrazena.",

    // Back to home
    "back.home": "Zpět na úvodní stránku",

    // Common buttons
    "button.learnmore": "Zjistit více",
    "button.contactus": "Kontaktujte nás",
    "button.exploreproducts": "Prozkoumat naše produkty",

    // About page
    "about.title": "O nás",
    "about.subtitle": "Zjistěte více o naší misi, vizi a závazku k udržitelnému nakládání s odpady",
    "about.vision.title": "Od lokálních řešení k udržitelné a dekarbonizované budoucnosti",
    "about.team.title": "Náš tým",
    "about.cta.title": "Připojte se k nám při vytváření udržitelné budoucnosti",
    "about.cta.subtitle":
      "Zjistěte, jak vám naše inovativní řešení mohou pomoci přeměnit odpad na cenné zdroje a přispět k čistší planetě.",
    "about.vision.paragraph1":
      "Pevně věříme, že řešení globálních environmentálních výzev začíná na lokální úrovni. Naším posláním je efektivně přeměňovat biologicky rozložitelný odpad na hygienicky stabilizované produkty, bezpečně a udržitelně využitelné v zemědělství nebo při výrobě energie. Tímto přímo přispíváme ke zmírnění skleníkového efektu a dekarbonizaci společnosti, nahrazujeme fosilní paliva a chemická hnojiva přírodními alternativami.",
    "about.vision.paragraph2":
      "Od počátku bylo naším cílem vyvíjet technologie, které jsou nejen globálně aplikovatelné, ale také šetrné k životnímu prostředí a podporující udržitelnost. Specializujeme se na navrhování a výrobu inovativních systémů aerobní fermentace a sušicích technologií s důrazem na nízkou spotřebu energie a obnovitelné zdroje energie, jako jsou fotovoltaické systémy, umožňující provoz i v odlehlých lokalitách bez připojení k elektrické síti.",
    "about.vision.paragraph3":
      "Naše patentované technologie – BIOKON, EWA, BIOS a BEWA – nabízejí škálovatelná řešení od malých lokálních jednotek až po vysokokapacitní zařízení, flexibilně splňující různorodé potřeby regionů a komunit. Díky pokročilému řízení procesu aerobní fermentace můžeme rychle a bezpečně přeměnit bioodpad na hodnotný kompost a biopalivo. Tento přístup podporuje cirkulární ekonomiku návratem živin do půdy, pomáhá obcím, městům a podnikům efektivně využívat odpadní materiály a pozitivně ovlivňuje biodiverzitu krajiny.",
    "about.vision.paragraph4":
      "Naší vizí je svět, ve kterém každý lokální krok vede k významné globální změně – směrem k čistšímu ovzduší, zdravější půdě, dekarbonizaci společnosti a udržitelné budoucnosti.",

    // CEO titles - Assuming these are job titles
    "team.ceo": "Generální ředitel (CEO)",
    "team.sales": "Obchodní ředitel",
    "team.technical": "Technický ředitel, vedoucí R&D",
    "team.environmental": "Manažer environmentálních projektů",

    // Contact page
    "contact.title": "Kontakty",
    "contact.subtitle": "Spojte se s naším týmem a dozvíte se více o našich produktech a řešeních",
    "contact.address": "Adresa",
    "contact.phone": "Telefon",
    "contact.email": "E-mail",
    "contact.person": "Kontaktní osoba",
    "contact.salesmanager": "Obchodní manažer",

    // Products page
    "products.page.title": "Naše produkty",
    "products.page.subtitle":
      "Objevte naši řadu ekologických aerobních fermentorů navržených pro efektivní zpracování bioodpadu",
    "products.cta.title": "Najděte správné řešení pro vaše potřeby",
    "products.cta.subtitle":
      "Nejste si jisti, který produkt je pro vás vhodný? Kontaktujte náš tým pro odborné poradenství přizpůsobené vašim specifickým požadavkům.",

    // Solutions page
    "solutions.title": "Naše řešení",
    "solutions.subtitle": "Objevte, jak naše inovativní aerobní fermentory mohou transformovat váš proces nakládání s odpady",
    "solutions.intro.title":
      "Ekologické zpracování biologicky rozložitelného odpadu pomocí technologie aerobní fermentace",
    "solutions.overview.title": "Komplexní řešení pro nakládání s odpady",
    "solutions.overview.subtitle": "Nabízíme komplexní řešení pro různé výzvy v oblasti nakládání s odpady",

    "solutions.municipal.title": "Nakládání s komunálním odpadem",
    "solutions.municipal.desc":
      "Naše řešení jsou ideální pro obce, které chtějí efektivně zpracovávat biologicky rozložitelný odpad z obytných oblastí, parků a veřejných prostranství. Fermentory BIOKON a EWA lze snadno integrovat do stávajících systémů nakládání s odpady.",

    "solutions.highcapacity.title": "Vysokokapacitní řešení pro zpracování odpadu",
    "solutions.highcapacity.desc":
      "Náš fermentor BIOS je navržen pro průmyslové provozy zpracovávající velké objemy biologicky rozložitelného odpadu nebo podsítnou frakci komunálního odpadu z třídicích linek. Prostřednictvím rychlé hygienizace přeměňujeme tento materiál na energeticky bohaté palivo vhodné pro efektivní energetické využití.",

    "solutions.wastewater.title": "Čistírny odpadních vod",
    "solutions.wastewater.desc":
      "Náš fermentor EWA je speciálně navržen pro zpracování kalů z čistíren odpadních vod a poskytuje efektivní a ekologické řešení pro tento náročný odpadní proud.",

    "solutions.agricultural.title": "Zemědělské aplikace",
    "solutions.agricultural.desc":
      "Pro farmy a zemědělské provozy poskytují naše fermentory vynikající řešení pro nakládání se zvířecím odpadem, zbytky plodin a dalšími zemědělskými vedlejšími produkty.",

    "solutions.process.title": "Náš proces",
    "solutions.process.subtitle": "Jak naše technologie aerobní fermentace přeměňuje odpad na cenné zdroje",

    "solutions.step1.title": "Sběr a nakládka",
    "solutions.step1.desc":
      "Biologicky rozložitelný odpad je sbírán a nakládán do fermentoru pomocí standardního vybavení, jako jsou čelní nakladače.",

    "solutions.step2.title": "Aerobní fermentace",
    "solutions.step2.desc":
      "Začíná řízený proces fermentace, přičemž teploty přirozeně stoupají na 70-80 °C, což eliminuje patogeny.",

    "solutions.step3.title": "Monitorování a řízení",
    "solutions.step3.desc":
      "Naše automatizované systémy monitorují a řídí proces, zajišťují optimální podmínky pro efektivní fermentaci.",

    "solutions.step4.title": "Vykládka a využití",
    "solutions.step4.desc":
      "Po 48-72 hodinách je hygienizovaný materiál vyložen, připraven k použití jako zlepšovač půdy nebo k dalšímu zpracování.",

    "solutions.applications.title": "Aplikace",
    "solutions.applications.subtitle": "Naše technologie lze aplikovat na různé odpadní proudy a průmyslová odvětví",

    "solutions.endproducts.title": "Konečné produkty",
    "solutions.endproducts.subtitle": "Náš fermentační proces vytváří hodnotné výstupy z toho, co bylo kdysi odpadem",

    "solutions.soil.title": "Zlepšovač půdy",
    "solutions.biomass.title": "Biomasa jako palivo",

    "solutions.cta.title": "Jste připraveni transformovat své nakládání s odpady?",
    "solutions.cta.subtitle":
      "Kontaktujte nás ještě dnes a projednejte, jak naše řešení mohou řešit vaše specifické výzvy v oblasti nakládání s odpady.",

    // Implementations page
    "implementations.title": "Realizace",
    "implementations.subtitle": "Prozkoumejte naše úspěšné projekty a realizace po celém světě",
    "implementations.ewa.title": "Aerobní fermentor EWA",
    "implementations.installations": "úspěšných instalací v",
    "implementations.countries": "zemích",

    "implementations.waste": "Odpad",
    "implementations.product": "Produkt",

    "implementations.cta.title": "Jste připraveni připojit se k našim úspěšným příběhům?",
    "implementations.cta.subtitle":
      "Kontaktujte nás ještě dnes a projednejte, jak naše řešení mohou řešit vaše specifické výzvy v oblasti nakládání s odpady.",

    // Product detail pages
    "product.advantages": "Hlavní výhody",
    "product.technical": "Technické informace",
    "product.optional": "Volitelné funkce",

    // AFR page (Alternative Fuel Recovery)
    "afr.title": "Zhodnocení alternativních paliv",
    "afr.subtitle": "Již brzy - Tato stránka je ve vývoji",
    "afr.message":
      "Aktuálně aktualizujeme informace o zhodnocení alternativních paliv. Vraťte se prosím brzy pro podrobnosti o našich řešeních AFR, nebo nás kontaktujte přímo pro více informací.",
    "afr.contact": "Kontaktujte nás pro informace",

    // BIOKON optional features
    "biokon.optional.photovoltaic":
      "Volitelná fotovoltaika s bateriemi může umožnit ostrovní provoz, pokud dostupné sluneční záření a uložená energie postačují.",
    "biokon.optional.preheating":
      "Volitelný předehřev vsázky usnadňuje zahájení procesu; hygienizace vyžaduje doložené dosažení předepsané teploty a doby jejího působení.",
    "biokon.optional.biofilter":
      "Fermentor může být vybaven integrovaným biofiltrem pro zvýšení environmentální výkonnosti.",
    "biokon.optional.customizable":
      "Parametry řešení lze upravit podle požadavků zákazníka pro provoz fermentoru podle místa instalace a ročních období.",
    "biokon.optional.title.photovoltaic": "Fotovoltaický systém",
    "biokon.optional.title.preheating": "Předehřívání vsázky",
    "biokon.optional.title.biofilter": "Integrovaný biofiltr",
    "biokon.optional.title.customizable": "Přizpůsobitelné parametry",

    // BIOKON specifications
    "biokon.specs.capacity": "Pracovní objem",
    "biokon.specs.weight": "Hmotnost",
    "biokon.specs.max_batch_weight": "Maximální hmotnost vsázky",
    "biokon.specs.length": "Délka",
    "biokon.specs.width": "Šířka",
    "biokon.specs.height": "Výška",
    "biokon.specs.power_supply": "Napájení",
    "biokon.specs.power_consumption_standby": "Spotřeba energie - pohotovostní režim",
    "biokon.specs.power_consumption_aeration": "Spotřeba energie během aerace",
    "biokon.specs.power_consumption_preheating": "Spotřeba energie - s volitelným předehříváním vsázky",
    "biokon.specs.frame_hook_lift": "Rám a hákový nakladač",
    "biokon.specs.frame_hook_lift_value": "Kompatibilní s hákovým nosičem; hák a výstupky potvrzuje výkres objednané verze",
    "biokon.specs.processing_capacity": "Orientační roční kapacita",
    "biokon.specs.throughput_value": "Přibližně 1 000 t/rok",
    "biokon.specs.throughput_note": "Hmotnost vsázky, délka cyklu a provozní dny",

    // EWA specifications
    "ewa.specs.functional_volume": "Funkční vnitřní objem",
    "ewa.specs.processing_capacity": "Zpracovatelská kapacita",
    "ewa.specs.capacity_value": "Přibližně 1 500 t/rok",
    "ewa.specs.capacity_note": "Závisí na hmotnosti dávky, délce cyklu a provozních dnech",
    "ewa.specs.container_type": "Typ kontejneru",
    "ewa.specs.container_type_value": "Upravený ISO 40 stop High Cube",
    "ewa.specs.length": "Délka",
    "ewa.specs.width": "Šířka",
    "ewa.specs.height": "Výška",
    "ewa.specs.power_supply": "Napájení",
    "ewa.specs.power_consumption_standby": "Spotřeba energie - pohotovostní režim",
    "ewa.specs.power_consumption_operation": "Spotřeba energie během provozu",
    "ewa.specs.sanitization_temperature": "Teplota hygienizace",
    "ewa.specs.sanitization_temperature_value": "Až 80°C",
    "ewa.specs.process_duration": "Doba procesu",
    "ewa.specs.hours": "hodin",
    "ewa.specs.certifications": "Ověření EU ETV",
    "ewa.specs.certifications_value": "EWA 2020: hygienizace vybraných vedlejších živočišných produktů kategorií 2 a 3 za stanovených podmínek. Certifikát VN20160014, vydán 29. ledna 2021.",

    // Download brochure
    "product.download.brochure": "Stáhnout brožuru",

    // BEWABOX
    "bewabox.title": "Tunelový fermentor BEWABOX",
    "bewabox.subtitle": "Uzavřený železobetonový tunelový fermentor pro aerobní fermentaci a biologickou stabilizaci podsítné frakce komunálního odpadu, bioodpadu, čistírenských kalů a dalších biologicky rozložitelných odpadních proudů.",
    "bewabox.feature1.title": "Bez obracení v reaktoru",
    "bewabox.feature1.desc": "Biologická stabilizace bez mechanického obracení uvnitř reaktoru, snižující provozní složitost a interní manipulaci s materiálem.",
    "bewabox.feature2.title": "Chráněná podlahová aerace",
    "bewabox.feature2.desc": "Chráněné podlahové vývody vzduchu jsou přístupné přes odnímatelné chemicky odolné kryty pro kontrolu a čištění.",
    "bewabox.feature3.title": "Škálovatelná konfigurace",
    "bewabox.feature3.desc": "Více tunelových boxů lze instalovat vedle sebe pro dosažení požadované kapacity místa.",
    "bewabox.technology.title": "Popis technologie",
    "bewabox.technology.desc1": "BEWABOX zpracovává podsítné frakce z třídění komunálního odpadu, biologicky rozložitelné odpady a vhodné směsi s kaly v uzavřeném železobetonovém dávkovém tunelu. Podlahová aerace dodává vzduch bez mechanického převrstvování. Podle vstupů a podmínek projektu umožňuje stabilizaci nebo sušení.",
    "bewabox.technology.desc2": "Stavební část může realizovat místní dodavatel. SOLBIEN může dodat systém podlahové aerace, měření a automatizaci pro sledování procesu, záznam provozních údajů a vzdálenou diagnostiku. Odpadní vzduch lze čistit ve vhodně navrženém biofiltru.",
    "bewabox.applications.title": "Typické aplikace",
    "bewabox.app1": "Stabilizace podsítné frakce komunálního odpadu",
    "bewabox.app2": "Biologická stabilizace před skládkováním nebo dalším zpracováním",
    "bewabox.app3": "Zpracování biologicky rozložitelného komunálního odpadu",
    "bewabox.app4": "Čistírenské kaly a směsi na bázi kalů",
    "bewabox.app5": "Sušení nebo příprava materiálu pro výrobu RDF / SRF",
    "bewabox.app6": "Velká obecní a regionální zařízení pro zpracování odpadu",
    "bewabox.specs.capacity": "Orientační roční kapacita referenčního tunelu",
    "bewabox.specs.capacity_value": "Přibližně 4 400 t/rok",
    "bewabox.specs.capacity_note": "192 t/dávka × 23 dávek/rok = 4 416 t/rok",
    "bewabox.specs.reference_tunnel": "Referenční tunel (Š × D × V)",
    "bewabox.specs.batch_mass": "Hmotnost dávky",
    "bewabox.specs.batches": "Počet dávek ročně",
    "bewabox.specs.batches_value": "Přibližně 23",
    "bewabox.specs.duration": "Typická doba zpracování",
    "bewabox.specs.duration_value": "Přibližně 15 dní",
    "bewabox.specs.fan": "Ventilátor aerace",
    "bewabox.specs.fan_value": "Cca 2,5 kW (pouze aerace)",
    "bewabox.specs.process": "Typ procesu",
    "bewabox.specs.process_value": "Tunelový vsázkový proces",
    "bewabox.specs.best_fit": "Nejvhodnější pro",
    "bewabox.specs.best_fit_value": "Podsítná frakce & velká zařízení",
    "bewabox.specs.construction": "Konstrukce",
    "bewabox.specs.construction_value": "Železobeton",
    "bewabox.specs.aeration": "Aerační systém",
    "bewabox.specs.aeration_value": "Chráněné podlahové vývody, odnímatelné kryty",
    "bewabox.specs.scalability": "Škálovatelnost",
    "bewabox.specs.scalability_value": "Více boxů vedle sebe",
    "bewabox.cta": "Více o BEWABOX",
    "bewabox.description": "BEWABOX je uzavřený železobetonový tunelový fermentor pro aerobní fermentaci a biologickou stabilizaci podsítné frakce komunálního odpadu, bioodpadu, čistírenských kalů a dalších biologicky rozložitelných odpadních proudů.",
  },
}
