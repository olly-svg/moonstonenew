"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { useLanguage } from "@/context/language-context"

const menuCategories = {
  it: [
    {
      id: "antipasti",
      name: "Antipasti",
      items: [
        { name: "Involtino Primavera Vegetariano", description: "4 pezzi serviti con salsa agrodolce", price: "6,00" },
        { name: "Patatine Fritte", description: "Servito con salsa di pomodoro", price: "3,90" },
        { name: "Bastoncini di Pesce", description: "Servito con patatine fritte e salsa tartara", price: "10,00" },
        { name: "Bastoncini di Pollo", description: "Servito con patatine fritte e salsa tartara", price: "10,00" },
        { name: "Gamberi Fritti in Pastella", description: "Con patatine fritte", price: "14,00" },
      ],
    },
    {
      id: "riso",
      name: "Riso Fritto",
      items: [
        { name: "Riso Fritto di Verdure", description: "Senza uova", price: "5,00 / 10,00" },
        { name: "Riso Fritto con Verdure e Uova", description: "Classico", price: "5,50 / 11,00" },
        { name: "Riso Fritto con Pollo", description: "Medio o Grande", price: "6,00 / 12,00" },
        { name: "Riso Fritto ai Frutti di Mare", description: "Con gamberi, calamari e seppie", price: "6,50 / 13,00" },
        { name: "Riso Fritto Misto", description: "Con pollo e frutti di mare", price: "6,50 / 13,00" },
        { name: "Riso Fritto Speciale Moonstone", description: "La nostra specialita della casa", price: "30,00" },
      ],
    },
    {
      id: "koththu",
      name: "Koththu",
      items: [
        { name: "Uovo Koththu", description: "Tradizionale dello Sri Lanka", price: "5,50 / 10,00" },
        { name: "Pollo Koththu", description: "Con pollo tenero", price: "6,00 / 12,00" },
        { name: "Pollo Arrosto Koththu", description: "Con pollo arrosto", price: "6,00 / 12,00" },
        { name: "Frutti di Mare Koththu", description: "Pesci, gamberi, seppie", price: "7,00 / 13,00" },
        { name: "Koththu Misti", description: "Pesce, gamberi, seppie, pollo, manzo, maiale", price: "7,50 / 14,00" },
      ],
    },
    {
      id: "formaggio",
      name: "Formaggio Koththu",
      items: [
        { name: "Pollo Arrosto e Formaggio", description: "Koththu cremoso", price: "7,00 / 14,00" },
        { name: "Pollo all'Igname Stile Tailandese", description: "Sapori thai autentici", price: "14,00" },
        { name: "Anacardi", description: "Con anacardi croccanti", price: "10,00" },
      ],
    },
    {
      id: "gelato",
      name: "Gelato & Dolci",
      items: [
        { name: "Watalappan", description: "Dolce tradizionale dello Sri Lanka", price: "3,00" },
        { name: "Gelato Vaniglia", description: "Cremoso e delicato", price: "3,00" },
        { name: "Gelato Cioccolato", description: "Intenso e ricco", price: "3,00" },
        { name: "Gelato Fragola", description: "Fresco e fruttato", price: "3,00" },
        { name: "Platter di Frutta - Ananas", description: "Frutta fresca di stagione", price: "3,00" },
      ],
    },
  ],
  en: [
    {
      id: "antipasti",
      name: "Appetizers",
      items: [
        { name: "Vegetarian Spring Rolls", description: "4 pieces served with sweet and sour sauce", price: "6.00" },
        { name: "French Fries", description: "Served with tomato sauce", price: "3.90" },
        { name: "Fish Sticks", description: "Served with fries and tartar sauce", price: "10.00" },
        { name: "Chicken Sticks", description: "Served with fries and tartar sauce", price: "10.00" },
        { name: "Battered Fried Shrimp", description: "With french fries", price: "14.00" },
      ],
    },
    {
      id: "riso",
      name: "Fried Rice",
      items: [
        { name: "Vegetable Fried Rice", description: "No eggs", price: "5.00 / 10.00" },
        { name: "Vegetable & Egg Fried Rice", description: "Classic", price: "5.50 / 11.00" },
        { name: "Chicken Fried Rice", description: "Medium or Large", price: "6.00 / 12.00" },
        { name: "Seafood Fried Rice", description: "With shrimp, squid and cuttlefish", price: "6.50 / 13.00" },
        { name: "Mixed Fried Rice", description: "With chicken and seafood", price: "6.50 / 13.00" },
        { name: "Moonstone Special Fried Rice", description: "Our house specialty", price: "30.00" },
      ],
    },
    {
      id: "koththu",
      name: "Koththu",
      items: [
        { name: "Egg Koththu", description: "Traditional Sri Lankan", price: "5.50 / 10.00" },
        { name: "Chicken Koththu", description: "With tender chicken", price: "6.00 / 12.00" },
        { name: "Roast Chicken Koththu", description: "With roast chicken", price: "6.00 / 12.00" },
        { name: "Seafood Koththu", description: "Fish, shrimp, cuttlefish", price: "7.00 / 13.00" },
        { name: "Mixed Koththu", description: "Fish, shrimp, cuttlefish, chicken, beef, pork", price: "7.50 / 14.00" },
      ],
    },
    {
      id: "formaggio",
      name: "Cheese Koththu",
      items: [
        { name: "Roast Chicken & Cheese", description: "Creamy koththu", price: "7.00 / 14.00" },
        { name: "Thai Style Chicken", description: "Authentic Thai flavors", price: "14.00" },
        { name: "Cashew Nuts", description: "With crunchy cashews", price: "10.00" },
      ],
    },
    {
      id: "gelato",
      name: "Ice Cream & Desserts",
      items: [
        { name: "Watalappan", description: "Traditional Sri Lankan dessert", price: "3.00" },
        { name: "Vanilla Ice Cream", description: "Creamy and delicate", price: "3.00" },
        { name: "Chocolate Ice Cream", description: "Rich and intense", price: "3.00" },
        { name: "Strawberry Ice Cream", description: "Fresh and fruity", price: "3.00" },
        { name: "Fruit Platter - Pineapple", description: "Fresh seasonal fruit", price: "3.00" },
      ],
    },
  ],
}

const foodImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-iMrRKlx9rKe66ARgUVuYcMYqZfFxQy.jpeg",
    alt: "Tandoori Chicken",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0p4h1cpBy5GcU8BQnp1lxC8LQDSnzZ.png",
    alt: "Samosas and appetizers",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WoK7TZOcuhVFi7SRzB7L4eHKmysVrR.png",
    alt: "Spring rolls",
  },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("antipasti")
  const { language } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const categories = menuCategories[language]
  const currentCategory = categories.find((cat) => cat.id === activeCategory)

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#FFEF00]/60 text-sm uppercase tracking-widest mb-4">
            {language === "it" ? "Il Nostro Menu" : "Our Menu"}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#FFEF00] mb-6">
            {language === "it" ? "Sapori Autentici dell'Asia" : "Authentic Asian Flavors"}
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            {language === "it" 
              ? "Esplora la nostra selezione di piatti tradizionali cinesi e dello Sri Lanka, preparati con ingredienti freschi e ricette autentiche."
              : "Explore our selection of traditional Chinese and Sri Lankan dishes, prepared with fresh ingredients and authentic recipes."}
          </p>
        </motion.div>

        {/* Food Images */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-16"
        >
          {foodImages.map((img, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[4/3] overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            </motion.div>
          ))}
        </motion.div>

        {/* Category Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 text-sm uppercase tracking-wider transition-all ${
                activeCategory === category.id
                  ? "bg-[#FFEF00] text-black font-semibold"
                  : "border border-[#FFEF00]/30 text-[#FFEF00]/70 hover:border-[#FFEF00] hover:text-[#FFEF00]"
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {currentCategory?.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex justify-between items-start gap-4 pb-6 border-b border-[#FFEF00]/10 group"
                >
                  <div>
                    <h3 className="text-[#FFEF00] text-lg font-medium group-hover:text-[#FFEF00]/80 transition-colors">{item.name}</h3>
                    <p className="text-white/50 text-sm mt-1">{item.description}</p>
                  </div>
                  <p className="text-[#FFEF00] font-serif text-xl whitespace-nowrap">
                    &euro; {item.price}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-white/60 mb-6">
            {language === "it" 
              ? "Visualizza il menu completo con oltre 150 piatti" 
              : "View the full menu with over 150 dishes"}
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FFEF00] text-black px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-[#FFEF00]/90 transition-colors shadow-lg shadow-[#FFEF00]/25"
            >
              {language === "it" ? "Menu Completo & Ordina" : "Full Menu & Order"}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
