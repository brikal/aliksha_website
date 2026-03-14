import type { Metadata } from 'next'
import { Jost } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Aliksha Dresses & Kurtis | Gujarat Factory Outlet',
    template: '%s | Aliksha Dresses & Kurtis',
  },
  description: 'Shop Bandhani, Batik, Ajrakh sarees & dresses direct from our Gujarat factory. Wholesale and retail pricing. Visit our online showroom at aliksha.in.',
  metadataBase: new URL('https://aliksha.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://aliksha.in',
    siteName: 'Aliksha Dresses & Kurtis',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="min-h-screen antialiased" style={{ fontFamily: 'var(--font-jost), Jost, sans-serif' }}>
        <Navbar />
        <main className="pt-16 md:pt-[72px]">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
