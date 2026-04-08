"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { MenuSection } from "@/components/menu-section"
import { Gallery } from "@/components/gallery"
import { Hours } from "@/components/hours"
import { Footer } from "@/components/footer"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Header />
      <LanguageSwitcher />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Hours />
      <Footer />
    </main>
  )
}
