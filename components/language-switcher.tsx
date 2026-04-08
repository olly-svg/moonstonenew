"use client"

import { useLanguage } from "@/context/language-context"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: "it" as const, name: "Italiano", flag: "🇮🇹" },
    { code: "en" as const, name: "English", flag: "🇬🇧" },
  ]

  const currentLang = languages.find((l) => l.code === language) || languages[0]
  const otherLang = languages.find((l) => l.code !== language) || languages[1]

  return (
    <div className="fixed top-24 right-4 z-50 md:top-28">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="relative"
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-full bg-secondary/80 backdrop-blur-sm px-3 py-2 text-sm font-medium text-foreground border border-border hover:bg-secondary transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-lg">{currentLang.flag}</span>
          <span className="hidden sm:inline">{currentLang.code.toUpperCase()}</span>
          <svg
            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-36 rounded-lg bg-secondary/95 backdrop-blur-sm border border-border shadow-xl overflow-hidden"
            >
              <button
                onClick={() => {
                  setLanguage(otherLang.code)
                  setIsOpen(false)
                }}
                className="flex w-full items-center gap-2 px-4 py-3 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span className="text-lg">{otherLang.flag}</span>
                <span>{otherLang.name}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
