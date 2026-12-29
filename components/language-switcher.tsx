"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"

export default function LanguageSwitcher({ onSelect }: { onSelect?: () => void } = {}) {
  const { language, setLanguage } = useLanguage()

  return (
    <>
      <Button
        variant={language === "EN" ? "default" : "outline"}
        size="sm"
        aria-pressed={language === "EN"}
        onClick={() => {
          setLanguage("EN")
          onSelect?.()
        }}
        className="min-w-[44px] min-h-[44px] px-2 py-1 text-sm"
      >
        EN
      </Button>
      <Button
        variant={language === "CS" ? "default" : "outline"}
        size="sm"
        aria-pressed={language === "CS"}
        onClick={() => {
          setLanguage("CS")
          onSelect?.()
        }}
        className="min-w-[44px] min-h-[44px] px-2 py-1 text-sm"
      >
        CS
      </Button>
    </>
  )
}
