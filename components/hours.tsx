"use client"

import Link from "next/link"
import { Clock, MapPin, Phone } from "lucide-react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/context/language-context"

const scheduleData = {
  it: [
    { day: "Lunedi", hours: "Chiuso" },
    { day: "Martedi", hours: "Chiuso" },
    { day: "Mercoledi", hours: "11:00 - 23:00" },
    { day: "Giovedi", hours: "11:00 - 23:00" },
    { day: "Venerdi", hours: "11:00 - 23:00" },
    { day: "Sabato", hours: "11:00 - 23:00" },
    { day: "Domenica", hours: "11:00 - 23:00" },
  ],
  en: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "Closed" },
    { day: "Wednesday", hours: "11:00 AM - 11:00 PM" },
    { day: "Thursday", hours: "11:00 AM - 11:00 PM" },
    { day: "Friday", hours: "11:00 AM - 11:00 PM" },
    { day: "Saturday", hours: "11:00 AM - 11:00 PM" },
    { day: "Sunday", hours: "11:00 AM - 11:00 PM" },
  ],
}

export function Hours() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { language } = useLanguage()
  
  const schedule = scheduleData[language]
  const today = new Date().getDay()
  const todayIndex = today === 0 ? 6 : today - 1
  const closedText = language === "it" ? "Chiuso" : "Closed"

  return (
    <section id="hours" className="py-24 bg-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#FFEF00]/60 text-sm uppercase tracking-widest mb-4">
              {language === "it" ? "Orari di Apertura" : "Opening Hours"}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#FFEF00] mb-8">
              {language === "it" ? "Quando Trovarci" : "When to Find Us"}
            </h2>

            <div className="space-y-4">
              {schedule.map((item, index) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`flex justify-between items-center py-3 border-b border-[#FFEF00]/10 ${
                    index === todayIndex ? "text-[#FFEF00]" : "text-white/70"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {index === todayIndex && (
                      <motion.span 
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-[#FFEF00] rounded-full" 
                      />
                    )}
                    <span className={index === todayIndex ? "font-semibold" : ""}>
                      {item.day}
                      {index === todayIndex && (
                        <span className="ml-2 text-xs text-[#FFEF00]/60">
                          ({language === "it" ? "Oggi" : "Today"})
                        </span>
                      )}
                    </span>
                  </span>
                  <span className={item.hours === closedText ? "text-red-400" : ""}>
                    {item.hours}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 p-4 bg-[#FFEF00]/5 border border-[#FFEF00]/20"
            >
              <p className="text-white/70 text-sm">
                <Clock className="inline w-4 h-4 mr-2 text-[#FFEF00]" />
                {language === "it" 
                  ? "Cucina aperta fino a 30 minuti prima della chiusura"
                  : "Kitchen open until 30 minutes before closing"}
              </p>
            </motion.div>
          </motion.div>

          {/* Contact & Location */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[#FFEF00]/60 text-sm uppercase tracking-widest mb-4">
              {language === "it" ? "Contatti" : "Contact"}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#FFEF00] mb-8">
              {language === "it" ? "Vieni a Trovarci" : "Come Visit Us"}
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.3 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-[#FFEF00]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#FFEF00]" />
                </div>
                <div>
                  <h3 className="text-[#FFEF00] font-medium mb-1">
                    {language === "it" ? "Indirizzo" : "Address"}
                  </h3>
                  <p className="text-white/70">
                    Via San Giovanni Bosco N.25<br />
                    98122 Messina, Italia
                  </p>
                  <a
                    href="https://maps.google.com/?q=Via+San+Giovanni+Bosco+25+Messina+Italy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFEF00] text-sm hover:underline mt-2 inline-block"
                  >
                    {language === "it" ? "Apri in Google Maps" : "Open in Google Maps"}
                  </a>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-[#FFEF00]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#FFEF00]" />
                </div>
                <div>
                  <h3 className="text-[#FFEF00] font-medium mb-1">
                    {language === "it" ? "Telefono" : "Phone"}
                  </h3>
                  <p className="text-white/70">
                    <a href="tel:+393922500670" className="hover:text-[#FFEF00] transition-colors">
                      +39 392 250 0670
                    </a>
                  </p>
                  <p className="text-white/70">
                    <a href="tel:+393245821371" className="hover:text-[#FFEF00] transition-colors">
                      +39 324 582 1371
                    </a>
                  </p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.5 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-[#FFEF00]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#FFEF00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#FFEF00] font-medium mb-1">Email</h3>
                  <a
                    href="mailto:Moonstoneristorante@gmail.com"
                    className="text-white/70 hover:text-[#FFEF00] transition-colors"
                  >
                    Moonstoneristorante@gmail.com
                  </a>
                </div>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="https://www.thefork.co.uk/restaurant/moonstone-ristorante-r852103"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FFEF00] text-black px-6 py-4 text-sm uppercase tracking-widest font-semibold text-center hover:bg-[#FFEF00]/90 transition-colors block shadow-lg shadow-[#FFEF00]/25"
                >
                  {language === "it" ? "Prenota un Tavolo" : "Book a Table"}
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="https://www.justeat.it/restaurants-moonstone-ristorante-chinese-messina/menu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#FFEF00] text-[#FFEF00] px-6 py-4 text-sm uppercase tracking-widest text-center hover:bg-[#FFEF00]/10 transition-colors block"
                >
                  {language === "it" ? "Ordina a Domicilio" : "Order Delivery"}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
