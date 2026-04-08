"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/context/language-context"

export function About() {
  const { language } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="py-24 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Grid */}
          <motion.div 
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <motion.div 
                variants={itemVariants}
                className="relative aspect-[3/4] overflow-hidden group"
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-rgxx0jkYFlrD14SMKQjAZTiduOG9uZ.jpeg"
                  alt="Interior dining area with artwork"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
              <motion.div 
                variants={itemVariants}
                className="relative aspect-square overflow-hidden group"
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-uo3WKQgV4c7d6sqrIwxIewzctcg99z.png"
                  alt="Appetizers display"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            </div>
            <div className="space-y-4 pt-8">
              <motion.div 
                variants={itemVariants}
                className="relative aspect-square overflow-hidden group"
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-rgxx0jkYFlrD14SMKQjAZTiduOG9uZ.jpeg"
                  alt="Owner at Moonstone"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
              <motion.div 
                variants={itemVariants}
                className="relative aspect-[3/4] overflow-hidden group"
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-woFAmELy8lasFda3kJdx11mk05VfcD.png"
                  alt="Cozy booth seating"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p 
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[#FFEF00]/60 text-sm uppercase tracking-widest mb-4"
            >
              {language === "it" ? "La Nostra Storia" : "Our Story"}
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5 }}
              className="font-serif text-4xl md:text-5xl text-[#FFEF00] mb-6 leading-tight"
            >
              {language === "it" ? "Tradizione e Passione in Ogni Piatto" : "Tradition and Passion in Every Dish"}
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6 }}
              className="space-y-6 text-white/80 leading-relaxed"
            >
              <p>
                {language === "it" 
                  ? "Moonstone Ristorante nasce dalla passione per la cucina asiatica autentica. Nel cuore di Messina, portiamo i sapori genuini della Cina e dello Sri Lanka, preparati con ingredienti freschi e ricette tramandate di generazione in generazione."
                  : "Moonstone Ristorante was born from a passion for authentic Asian cuisine. In the heart of Messina, we bring the genuine flavors of China and Sri Lanka, prepared with fresh ingredients and recipes passed down through generations."}
              </p>
              <p>
                {language === "it"
                  ? "Il nostro chef combina tecniche tradizionali con presentazioni moderne, creando un'esperienza culinaria unica. Dai classici involtini primavera al nostro famoso Koththu, ogni piatto racconta la storia delle nostre origini."
                  : "Our chef combines traditional techniques with modern presentations, creating a unique culinary experience. From classic spring rolls to our famous Koththu, every dish tells the story of our origins."}
              </p>
              <p>
                {language === "it"
                  ? "L'atmosfera calda e accogliente del nostro ristorante, con i suoi mattoni a vista e l'illuminazione soffusa, ti trasporta in un viaggio gastronomico indimenticabile."
                  : "The warm and welcoming atmosphere of our restaurant, with its exposed brick walls and soft lighting, transports you on an unforgettable gastronomic journey."}
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-[#FFEF00]/20"
            >
              {[
                { value: "150+", label: language === "it" ? "Piatti nel Menu" : "Menu Items" },
                { value: "100%", label: language === "it" ? "Ingredienti Freschi" : "Fresh Ingredients" },
                { value: "5+", label: language === "it" ? "Anni di Esperienza" : "Years Experience" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
                >
                  <p className="font-serif text-4xl text-[#FFEF00]">{stat.value}</p>
                  <p className="text-white/60 text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
