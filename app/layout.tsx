import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MobileBottomBar from '@/components/MobileBottomBar'
import SchemaMarkup from '@/components/SchemaMarkup'
import HubSpotTracking from '@/components/HubSpotTracking'

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  variable: '--font-body',
  display: 'swap',
})

const interTight = localFont({
  src: './fonts/inter-tight-latin.woff2',
  weight: '100 900',
  variable: '--font-display',
  display: 'swap',
})

const plexMono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://teamworkroofingkc.com'),
  title: 'Teamwork Roofing Services LLC | Kansas City Roofing & Exteriors',
  description: 'Built on Teamwork. Backed by Trust. Serving Kansas City Metro with premium roofing, gutters, siding, and windows. Same-week inspections, photo-proof documentation, clean site guarantee.',
  keywords: 'roofing Kansas City, roof replacement, roof repair, gutters, siding, windows, storm damage, insurance claims, Kansas City Metro, KCK, KCMO, Johnson County',
  openGraph: {
    title: 'Teamwork Roofing Services LLC | Kansas City Roofing & Exteriors',
    description: 'Built on Teamwork. Backed by Trust. Same-week inspections, photo-proof documentation, clean site guarantee.',
    url: 'https://teamworkroofingkc.com',
    siteName: 'Teamwork Roofing Services LLC',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/og/teamwork-roofing-og.jpg',
      width: 1200,
      height: 630,
      alt: 'Completed asphalt shingle roof in Kansas City, KS',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/teamwork-roofing-og.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${plexMono.variable}`}>
      <head>
        <SchemaMarkup />
      </head>
      <body className={inter.className}>
        {/* HubSpot Tracking Code - Site-Wide Analytics */}
        <Script
          id="hubspot-tracking"
          src="https://js-na2.hs-scripts.com/244741088.js"
          strategy="afterInteractive"
        />
        <HubSpotTracking />

        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  )
}
