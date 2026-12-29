"use client"

import Link from "next/link"
import { Leaf, Sun, Wind, ArrowUpRight, Download } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"
import copy from "./content.json"
import "./research.css"

const symbols = [Leaf, Sun, Wind]

export default function Research({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const t = copy[language]
  const item = t.articles.find(a => a.slug === slug)
  return <div lang={language.toLowerCase()} className="rd-shell">
    <Navbar />
    <main className="rd-content">
      {item ? <article className="rd-paper">
        <Link className="rd-back" href="/research">← {t.back}</Link>
        <div className="rd-label">{item.name} · {item.area}</div>
        <h1>{item.title}</h1>
        <div className="rd-info">
          <div>
            <div><strong>{language === "CS" ? "Autor článku" : "Author"} · Jaroslav Král</strong></div>
            <div>{language === "CS" ? "Zveřejněno" : "Published"} · <time dateTime="2026-12-29">{language === "CS" ? "29. 12. 2026" : "29 December 2026"}</time></div>
            {t.workplace}<br/>{t.period} · {item.period}
          </div>
          <a download={item.pdf} href={"/research/articles/"+item.pdf}><Download size={18} aria-hidden="true"/>{t.download}</a>
        </div>
        <p className="rd-intro">{item.lead}</p>
        {item.sections.map(([heading, body]) => <section key={heading}>
          <h2>{heading}</h2>{body.split("\n").map((line,i,lines) => {
            if (!line.startsWith("- ")) return <p key={i}>{line}</p>
            if (lines[i-1]?.startsWith("- ")) return null
            return <ul key={i}>{lines.filter(x => x.startsWith("- ")).map(x => <li key={x}>{x.slice(2)}</li>)}</ul>
          })}
        </section>)}
        <h2>{t.outcome}</h2>
        <aside>{item.result}</aside>
        {item.after && <p>{item.after}</p>}
        {item.links.length > 0 && <section><h2>{t.patent}</h2>
          <a className="rd-ref" href={item.links[0][1]}>{item.links[0][0]}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>}
        {item.funding && <section><h2>{t.support}</h2><p className="rd-credit">{item.funding}</p>
          <div className="rd-grant">{t.reg} <strong>{t.projectId}</strong><br/>{t.voucher} <strong>{t.voucherId}</strong></div>
          <img className="rd-logos" src="/research/articles/opst.jpg" alt={t.logos} width={1033} height={115}/>
          <a className="rd-ref" href={item.links[1][1]}>{item.links[1][0]}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>}
      </article> : <>
        <div className="rd-label">{t.tag}</div>
        <h1>{t.title}</h1>
        <p className="rd-intro">{t.intro}</p>
        <div className="rd-list">
          {t.articles.map((a, i) => {
            const Icon = symbols[i]
            return <Link key={a.slug} href={"/research/" + a.slug} className="rd-card">
              <div className="rd-line"><Icon size={28} aria-hidden="true" /><strong>{a.name}</strong></div>
              <span className="rd-label">{a.area}</span>
              <h2>{a.short}</h2><p>{a.summary}</p>
              <span className="rd-more">{t.more} →</span>
            </Link>
          })}
        </div>
        <section className="rd-sharing"><h2>{t.sharing}</h2><p>{t.shareCopy}</p>
          <p>{t.publicCopy}</p>
        </section>
      </>}
      <section className="rd-talk"><h2>{t.ask}</h2><p>{t.contact}</p>
        <a href="mailto:info@solbien.com">info@solbien.com<ArrowUpRight size={17} aria-hidden="true" /></a>
      </section>
    </main>
    <Footer />
  </div>
}
