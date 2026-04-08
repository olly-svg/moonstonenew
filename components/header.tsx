"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/language-context"

const navKeys = ["home", "about", "menu", "gallery", "hours"]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/98 backdrop-blur-md shadow-lg shadow-[#FFEF00]/5"
          : "bg-black/95 backdrop-blur-sm"
      } border-b border-[#FFEF00]/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="#home" className="flex-shrink-0">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8SDdSyMuOgalZA1DbpxgocPbkWj6xP.png"
                alt="Moonstone Ristorante"
                width={220}
                height={75}
                className="h-16 w-auto"
                priority
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navKeys.map((key, index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={key === "home" ? "#home" : `#${key}`}
                  className="text-[#FFEF00]/80 hover:text-[#FFEF00] transition-colors text-sm uppercase tracking-wider font-medium relative group"
                >
                  {t(key)}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFEF00] transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFEF00] border border-[#FFEF00] px-5 py-2.5 text-sm uppercase tracking-wider hover:bg-[#FFEF00]/10 transition-all duration-300"
              >
                {t("orderOnline")}
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFEF00] text-black px-5 py-2.5 text-sm uppercase tracking-wider font-semibold hover:bg-[#FFEF00]/90 transition-all duration-300 shadow-lg shadow-[#FFEF00]/25"
              >
                {t("bookTable")}
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#FFEF00] p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <nav className="flex flex-col gap-4 py-4 border-t border-[#FFEF00]/10">
                {navKeys.map((key, index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={key === "home" ? "#home" : `#${key}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-[#FFEF00]/80 hover:text-[#FFEF00] transition-colors text-sm uppercase tracking-wider py-2 block"
                    >
                      {t(key)}
                    </Link>
                  </motion.div>
                ))}
                <div className="flex flex-col gap-3 pt-4 border-t border-[#FFEF00]/10">
                  <Link
                    href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFEF00] border border-[#FFEF00] px-5 py-2.5 text-sm uppercase tracking-wider text-center hover:bg-[#FFEF00]/10 transition-colors"
                  >
                    {t("orderOnline")}
                  </Link>
                  <Link
                    href="https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#FFEF00] text-black px-5 py-2.5 text-sm uppercase tracking-wider font-semibold text-center hover:bg-[#FFEF00]/90 transition-colors"
                  >
                    {t("bookTable")}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
