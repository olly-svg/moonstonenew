import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/context/language-context'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Moonstone Ristorante | Authentic Asian Cuisine in Messina, Italy',
  description: 'Experience authentic Asian flavors at Moonstone Ristorante in Messina, Italy. Specializing in Chinese and Sri Lankan cuisine including Koththu, fried rice, and more. Reserve your table today.',
  keywords: 'Moonstone Ristorante, Asian restaurant Messina, Chinese food Italy, Sri Lankan cuisine, Koththu, fried rice, restaurant Messina',
  openGraph: {
    title: 'Moonstone Ristorante | Authentic Asian Cuisine',
    description: 'Experience authentic Asian flavors at Moonstone Ristorante in Messina, Italy.',
    type: 'website',
    locale: 'it_IT',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-black text-[#FFEF00]`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
