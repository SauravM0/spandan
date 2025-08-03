'use client'

import { ParallaxProvider } from 'react-scroll-parallax'
import { AnimatePresence } from 'framer-motion'

interface ClientProvidersProps {
  children: React.ReactNode
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <ParallaxProvider>
      <AnimatePresence mode="sync">
        {children}
      </AnimatePresence>
    </ParallaxProvider>
  )
}
