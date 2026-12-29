"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Mail, Phone } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function Footer() {
  const { t, language } = useLanguage()
  const phone = t("phone")
  const email = t("email")
  const links = [
    { href: "/products", label: t("products") },
    { href: "/solutions", label: t("solutions") },
    { href: "/research", label: language === "CS" ? "Výzkum a vývoj" : "Research and development" },
    { href: "/about", label: t("about") },
    { href: `/eu-projects?lang=${language.toLowerCase()}`, label: t("eu.projects") },
  ]

  return (
    <footer lang={language.toLowerCase()} className="bg-green-900 text-white">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-10 md:px-8 md:pt-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_auto] lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="-ml-1 inline-block">
              <Image
                src="/images/solbien_logotyp-bila.png"
                alt="SOLBIEN"
                width={150}
                height={40}
                className="h-14 w-auto"
                unoptimized
              />
            </Link>
            <address className="mt-2 not-italic leading-6 text-white/85">
              SOLBIEN a.s.
              <br />
              Dvořákova 1041/15, 702 00 Ostrava
              <br />
              {t("footer.country")}
            </address>
          </div>

          <nav aria-label={t("footer.quicklinks")}>
            <h3 className="mb-3 text-lg font-semibold">{t("footer.quicklinks")}</h3>
            <ul className="space-y-1">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-white/85 hover:text-white hover:underline underline-offset-4">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-3 text-lg font-semibold">{t("footer.contactus")}</h3>
            <div className="flex flex-col items-start gap-2">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-3 py-1 hover:underline underline-offset-4">
                <Phone aria-hidden="true" className="h-5 w-5 text-green-300" />
                {phone}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-3 py-1 hover:underline underline-offset-4">
                <Mail aria-hidden="true" className="h-5 w-5 text-green-300" />
                {email}
              </a>
              <Link href="/contacts" className="inline-flex items-center gap-2 py-1 font-medium text-green-200 hover:underline underline-offset-4">
                {t("footer.sales")}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-white/20 pt-5 text-balance text-center text-sm text-white/75">
          © {new Date().getFullYear()} SOLBIEN a.s. {t("footer.copyright")}
        </p>
      </div>
    </footer>
  )
}
