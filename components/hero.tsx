"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useLanguage } from "@/context/language-context"

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-1XH6h1d8I4dIkeTiVBwmX4Qigxq89T.jpeg"
          alt="Moonstone Ristorante Exterior"
          fill
          className="object-cover"
          priority
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-black/70" 
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8SDdSyMuOgalZA1DbpxgocPbkWj6xP.png"
            alt="Moonstone Ristorante"
            width={500}
            height={180}
            className="mx-auto w-80 md:w-[28rem] lg:w-[32rem] h-auto"
            priority
          />
        </motion.div>

        {/* Tagline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#FFEF00]/80 text-lg md:text-xl tracking-widest uppercase mb-4"
        >
          {language === "it" ? "Cucina Asiatica Autentica" : "Authentic Asian Cuisine"}
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#FFEF00] mb-6 leading-tight text-balance"
        >
          {language === "it" 
            ? "Un Viaggio di Sapori dall'Oriente" 
            : "A Journey of Flavors from the East"}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {language === "it" 
            ? "Scopri i sapori autentici della cucina cinese e dello Sri Lanka nel cuore di Messina. Ogni piatto racconta una storia di tradizione e passione."
            : "Discover the authentic flavors of Chinese and Sri Lankan cuisine in the heart of Messina. Every dish tells a story of tradition and passion."}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFEF00] text-black px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-[#FFEF00]/90 transition-colors w-full sm:w-auto inline-block shadow-lg shadow-[#FFEF00]/25"
            >
              {t("bookTable")}
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#FFEF00] text-[#FFEF00] px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-[#FFEF00]/10 transition-colors w-full sm:w-auto inline-block"
            >
              {t("orderOnline")}
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-[#FFEF00]/50 rounded-full flex items-start justify-center p-2"
          >
            <motion.div 
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-[#FFEF00] rounded-full" 
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
