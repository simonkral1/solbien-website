"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useRouter } from "next/navigation"
import { PageLanguageProvider, useLanguage, type Language } from "@/contexts/language-context"
import "./project.css"

const content = {
  "CS": {
    "code": "cs",
    "logo": "/images/eu-projects/eu-cs.png",
    "width": 3908,
    "height": 919,
    "title": "Marketing SOLBIEN a.s.",
    "label": "Projekty podpořené EU",
    "alt": "Spolufinancováno Evropskou unií",
    "intro": "S podporou Evropské unie představila společnost SOLBIEN a.s. na dvou mezinárodních veletrzích technologie EWA, BIOCON, BIOS a BEWABOX pro aerobní zpracování biologicky rozložitelných odpadů.",
    "cities": [
      "Mnichov, Německo",
      "Dubaj, Spojené arabské emiráty"
    ],
    "goalLabel": "Cíl projektu",
    "goal": "Cílem projektu byla účast společnosti SOLBIEN a.s. na mezinárodních veletrzích zaměřených na životní prostředí, technologie odpadového hospodářství, recyklaci a udržitelnost. SOLBIEN zde představila své technologie s cílem rozvíjet zahraniční prodej a navázat nové obchodní kontakty.",
    "resultLabel": "Výsledky",
    "result": "V Mnichově získala společnost SOLBIEN nové obchodní kontakty a obdržela žádosti o cenové nabídky a technické informace. V Dubaji jednala s potenciálními partnery o zpracování potravinového a zeleného odpadu a dohodla se na pokračování jednání."
  },
  "EN": {
    "code": "en",
    "logo": "/images/eu-projects/eu-en.png",
    "width": 4119,
    "height": 919,
    "title": "Marketing SOLBIEN a.s.",
    "label": "EU-funded projects",
    "alt": "Co-funded by the European Union",
    "intro": "With support from the European Union, SOLBIEN a.s. presented its EWA, BIOCON, BIOS and BEWABOX technologies for the aerobic treatment of biodegradable waste at two international trade fairs.",
    "cities": [
      "Munich, Germany",
      "Dubai, United Arab Emirates"
    ],
    "goalLabel": "Project objective",
    "goal": "The aim of the project was for SOLBIEN a.s. to take part in international trade fairs focused on the environment, waste management technologies, recycling and sustainability. SOLBIEN presented its technologies to develop international sales and establish new business contacts.",
    "resultLabel": "Results",
    "result": "In Munich, SOLBIEN made new business contacts and received requests for quotations and technical information. In Dubai, the company discussed food and green waste treatment with potential partners and agreed to continue talks."
  }
} as const

export default function Project({ requested }: { requested?: Language }) {
  const router = useRouter()
  return (
    <PageLanguageProvider requested={requested} onSelect={language =>
      router.replace(`/eu-projects?lang=${language.toLowerCase()}`, { scroll: false })
    }>
      <ProjectDetails />
    </PageLanguageProvider>
  )
}

function ProjectDetails() {
  const { language } = useLanguage()
  const p = content[language]
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="sb-eu" lang={p.code}>
        <article aria-labelledby="eu-title">
          <div className="eu-heading">
            <div>
              <p className="eu-kicker">{p.label}</p>
              <h1 id="eu-title">{p.title}</h1>
            </div>
            <img src={p.logo} width={p.width} height={p.height} alt={p.alt} />
          </div>
          <p className="eu-lead">{p.intro}</p>
          <ul>
            <li><strong>IFAT 2026</strong>{p.cities[0]}</li>
            <li><strong>WETEX 2026</strong>{p.cities[1]}</li>
          </ul>
          <section><h2>{p.goalLabel}</h2><p>{p.goal}</p></section>
          <section><h2>{p.resultLabel}</h2><p>{p.result}</p></section>
        </article>
      </main>
      <Footer />
    </div>
  )
}
