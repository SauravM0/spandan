import type { Metadata } from 'next'
import { Inter, Merriweather, Noto_Sans_Devanagari, Roboto } from 'next/font/google'
import '../styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ClientProviders from '../components/ClientProviders'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { BackToTopButton } from '@/components/ui/BackToTopButton'
import LiveChatWidget from '@/components/LiveChatWidget'
import AccessibilityTools from '@/components/AccessibilityTools'
import FloatingActionButton from '@/components/FloatingActionButton'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400'], // Only regular weight needed for body
  variable: '--font-roboto',
  display: 'swap'
})

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap'
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-marathi',
  display: 'swap'
})

// This font is now used in the html className below

export const metadata: Metadata = {
  title: {
    default: 'Spandan Super Speciality Clinic - Comprehensive Healthcare Services',
    template: '%s | Spandan Super Speciality Clinic'
  },
  description: 'Modern, comprehensive healthcare services including diagnostic packages, lab tests, and expert medical consultation. Led by Dr. Pratibha Pawal and Dr. Tukaram Aute.',
  keywords: ['clinic', 'healthcare', 'diagnostic', 'lab tests', 'medical consultation', 'health checkup'],
  authors: [{ name: 'Spandan Super Speciality Clinic' }],
  creator: 'Spandan Super Speciality Clinic',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Spandan Clinic',
  },
  formatDetection: {
    telephone: true,
    date: false,
    address: false,
    email: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://spandanclinic.com',
    title: 'Spandan Super Speciality Clinic',
    description: 'Comprehensive healthcare services with modern diagnostic facilities',
    siteName: 'Spandan Super Speciality Clinic',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spandan Super Speciality Clinic',
    description: 'Comprehensive healthcare services with modern diagnostic facilities',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'verification_code_here',
  },
}

export const viewport = {
  themeColor: '#2563eb', // Updated to primary color
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} ${merriweather.variable} ${notoSansDevanagari.variable}`} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Spandan Clinic" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col font-body antialiased bg-background text-foreground text-fluid"> {/* Changed font-sans to font-body */}
        <ClientProviders>
          <Header key="header" />
          <main key="main" className="flex-1 pt-24 @container p-4 md:p-6 lg:p-8">
            {children}
          </main>
          <Footer key="footer" />
          <ThemeToggle key="theme-toggle" />
          <BackToTopButton key="back-to-top" />
          <LiveChatWidget key="live-chat" />
          <AccessibilityTools key="accessibility" />
          <FloatingActionButton key="floating-action" />
        </ClientProviders>
      </body>
    </html>
  )
}
