"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/context/language-context"

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const { language, t } = useLanguage()

  const quickLinks = [
    { key: "about", href: "#about" },
    { key: "menu", href: "#menu" },
    { key: "gallery", href: "#gallery" },
    { key: "hours", href: "#hours" },
    { key: "bookTable", href: "https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103", external: true },
  ]

  return (
    <footer id="contact" className="bg-black border-t border-[#FFEF00]/10" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <motion.div whileHover={{ scale: 1.02 }}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8SDdSyMuOgalZA1DbpxgocPbkWj6xP.png"
                alt="Moonstone Ristorante"
                width={200}
                height={70}
                className="h-14 w-auto mb-6"
              />
            </motion.div>
            <p className="text-white/60 max-w-sm leading-relaxed">
              {language === "it" 
                ? "Cucina asiatica autentica nel cuore di Messina. Sapori della Cina e dello Sri Lanka preparati con passione e ingredienti freschi."
                : "Authentic Asian cuisine in the heart of Messina. Flavors of China and Sri Lanka prepared with passion and fresh ingredients."}
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <motion.a
                href="https://instagram.com/moonstone_ristorante"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, backgroundColor: "#FFEF00" }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-[#FFEF00]/10 flex items-center justify-center hover:text-black text-[#FFEF00] transition-all"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://facebook.com/Moonstone-Ristorante-61573734393339"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, backgroundColor: "#FFEF00" }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-[#FFEF00]/10 flex items-center justify-center hover:text-black text-[#FFEF00] transition-all"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-[#FFEF00] font-semibold uppercase tracking-wider mb-6">
              {language === "it" ? "Link Rapidi" : "Quick Links"}
            </h3>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.key}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <Link 
                    href={link.href} 
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-white/60 hover:text-[#FFEF00] transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-[#FFEF00] font-semibold uppercase tracking-wider mb-6">
              {language === "it" ? "Contatti" : "Contact"}
            </h3>
            <div className="space-y-3 text-white/60">
              <p>
                Via San Giovanni Bosco N.25<br />
                98122 Messina, Italia
              </p>
              <p>
                <a href="tel:+393922500670" className="hover:text-[#FFEF00] transition-colors">
                  +39 392 250 0670
                </a>
              </p>
              <p>
                <a href="tel:+393245821371" className="hover:text-[#FFEF00] transition-colors">
                  +39 324 582 1371
                </a>
              </p>
              <p>
                <a href="mailto:Moonstoneristorante@gmail.com" className="hover:text-[#FFEF00] transition-colors">
                  Moonstoneristorante@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.5 }}
        className="border-t border-[#FFEF00]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
            <p>
              &copy; {new Date().getFullYear()} Moonstone Ristorante. {language === "it" ? "Tutti i diritti riservati." : "All rights reserved."}
            </p>
            <div className="flex gap-6">
              <a
                href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFEF00] transition-colors"
              >
                {language === "it" ? "Ordina su Just Eat" : "Order on Just Eat"}
              </a>
              <a
                href="https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFEF00] transition-colors"
              >
                {language === "it" ? "Prenota su TheFork" : "Book on TheFork"}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
