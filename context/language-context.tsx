"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Language = "it" | "en"

interface Translations {
  [key: string]: {
    it: string
    en: string
  }
}

export const translations: Translations = {
  // Navigation
  home: { it: "Home", en: "Home" },
  about: { it: "Chi Siamo", en: "About" },
  menu: { it: "Menu", en: "Menu" },
  gallery: { it: "Galleria", en: "Gallery" },
  hours: { it: "Orari", en: "Hours" },
  contact: { it: "Contatti", en: "Contact" },
  orderOnline: { it: "Ordina Online", en: "Order Online" },
  bookTable: { it: "Prenota", en: "Book a Table" },
  
  // Hero
  heroTagline: { 
    it: "Sapori Autentici Asiatici nel Cuore della Sicilia", 
    en: "Authentic Asian Flavors in the Heart of Sicily" 
  },
  heroSubtitle: { 
    it: "Vivi un viaggio culinario attraverso la cucina asiatica tradizionale, preparata con passione e ingredienti freschi a Messina.", 
    en: "Experience a culinary journey through traditional Asian cuisine, prepared with passion and fresh ingredients in Messina." 
  },
  viewMenu: { it: "Scopri il Menu", en: "View Menu" },
  
  // About
  aboutTitle: { it: "La Nostra Storia", en: "Our Story" },
  aboutSubtitle: { 
    it: "Una Tradizione di Eccellenza", 
    en: "A Tradition of Excellence" 
  },
  aboutText1: { 
    it: "Benvenuti a Moonstone Ristorante, dove le ricche tradizioni culinarie asiatiche incontrano la calda ospitalita siciliana. La nostra cucina presenta autentici sapori dello Sri Lanka e della Cina, preparati con amore e ingredienti freschi.", 
    en: "Welcome to Moonstone Ristorante, where rich Asian culinary traditions meet warm Sicilian hospitality. Our kitchen features authentic Sri Lankan and Chinese flavors, prepared with love and fresh ingredients." 
  },
  aboutText2: { 
    it: "Ogni piatto racconta una storia di eredita e passione, portando i sapori vibranti dell Asia nella tua tavola nel cuore di Messina.", 
    en: "Every dish tells a story of heritage and passion, bringing the vibrant tastes of Asia to your table in the heart of Messina." 
  },
  yearsExperience: { it: "Anni di Esperienza", en: "Years of Experience" },
  authenticDishes: { it: "Piatti Autentici", en: "Authentic Dishes" },
  happyCustomers: { it: "Clienti Soddisfatti", en: "Happy Customers" },
  
  // Menu
  menuTitle: { it: "Il Nostro Menu", en: "Our Menu" },
  menuSubtitle: { 
    it: "Scopri i nostri piatti autentici asiatici", 
    en: "Discover our authentic Asian dishes" 
  },
  antipasti: { it: "Antipasti", en: "Appetizers" },
  rice: { it: "Riso", en: "Rice" },
  koththu: { it: "Koththu", en: "Koththu" },
  cheeseKoththu: { it: "Formaggio Koththu", en: "Cheese Koththu" },
  desserts: { it: "Dolci", en: "Desserts" },
  medium: { it: "Medio", en: "Medium" },
  large: { it: "Grande", en: "Large" },
  viewFullMenu: { it: "Vedi Menu Completo", en: "View Full Menu" },
  
  // Gallery
  galleryTitle: { it: "Galleria", en: "Gallery" },
  gallerySubtitle: { 
    it: "Scorci del nostro ristorante e delle nostre creazioni culinarie", 
    en: "Glimpses of our restaurant and culinary creations" 
  },
  followInstagram: { it: "Seguici su Instagram", en: "Follow us on Instagram" },
  
  // Hours
  hoursTitle: { it: "Orari di Apertura", en: "Opening Hours" },
  hoursSubtitle: { 
    it: "Vieni a trovarci", 
    en: "Come visit us" 
  },
  closed: { it: "Chiuso", en: "Closed" },
  today: { it: "Oggi", en: "Today" },
  findUs: { it: "Dove Trovarci", en: "Find Us" },
  callUs: { it: "Chiamaci", en: "Call Us" },
  emailUs: { it: "Scrivici", en: "Email Us" },
  followUs: { it: "Seguici", en: "Follow Us" },
  getDirections: { it: "Indicazioni", en: "Get Directions" },
  
  // Days
  monday: { it: "Lunedi", en: "Monday" },
  tuesday: { it: "Martedi", en: "Tuesday" },
  wednesday: { it: "Mercoledi", en: "Wednesday" },
  thursday: { it: "Giovedi", en: "Thursday" },
  friday: { it: "Venerdi", en: "Friday" },
  saturday: { it: "Sabato", en: "Saturday" },
  sunday: { it: "Domenica", en: "Sunday" },
  
  // Footer
  footerTagline: { 
    it: "Sapori autentici asiatici nel cuore della Sicilia", 
    en: "Authentic Asian flavors in the heart of Sicily" 
  },
  quickLinks: { it: "Link Rapidi", en: "Quick Links" },
  contactUs: { it: "Contattaci", en: "Contact Us" },
  allRightsReserved: { it: "Tutti i diritti riservati", en: "All rights reserved" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("it")

  const t = (key: string): string => {
    const translation = translations[key]
    if (!translation) return key
    return translation[language]
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
