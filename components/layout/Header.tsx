'use client'

import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { RippleButton } from '../ui/RippleButton'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const { scrollYProgress } = useScroll()
  
  // Animate header height and background opacity on scroll
  const headerHeight = useTransform(scrollYProgress, [0, 0.1], [90, 70])
  const headerBgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.95])
  const taglineOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home', marathiLabel: 'मुख्यपृष्ठ' },
    { href: '/services', label: 'Services', marathiLabel: 'सेवा' },
    { href: '/team', label: 'Our Team', marathiLabel: 'आमची टीम' },
    { href: '/resources', label: 'Resources', marathiLabel: 'संसाधने' },
    { href: '/contact', label: 'Contact', marathiLabel: 'संपर्क' },
  ]

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50"
        style={{ 
          scaleX: scrollYProgress,
          transformOrigin: '0%'
        }}
      />
      
      <motion.header 
        className="fixed top-0 w-full z-40"
        style={{ 
          height: headerHeight,
        }}
      >
        <motion.div
          className="absolute inset-0 bg-white/90 backdrop-blur-xl border-b border-white/20"
          style={{ 
            opacity: headerBgOpacity,
            boxShadow: isScrolled ? '0 8px 32px rgba(0, 82, 204, 0.1)' : 'none'
          }}
        />
        {/* Main Header */}
        <div className="relative container mx-auto px-4 sm:px-6 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src="/images/logo.png" alt="Spandan Super Speciality Clinic Logo" className="h-10 md:h-12" />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {navLinks.map((link) => (
                <motion.div key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative block text-base font-medium px-4 py-2 rounded-xl transition-all duration-300 group ${
                      pathname === link.href
                        ? 'text-primary font-semibold'
                        : 'text-gray-700'
                    }`}
                  >
                    <motion.div
                      whileHover={{ 
                        scale: 1.05, 
                        y: -2,
                        backgroundColor: 'rgba(0, 82, 204, 0.05)',
                        boxShadow: '0 4px 12px rgba(0, 82, 204, 0.15)'
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="px-4 py-2 rounded-xl"
                    >
                      <span className="relative z-10 group-hover:text-primary transition-colors duration-300">
                        {link.label}
                      </span>
                      <motion.div 
                        className="absolute bottom-0 left-1/2 h-0.5 bg-accent opacity-0 group-hover:opacity-100"
                        initial={{ width: 0, x: '-50%' }}
                        whileHover={{ width: '80%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" className="ml-4">
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <RippleButton className="btn-3d">
                    Book Appointment
                  </RippleButton>
                </motion.div>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100/50 focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Toggle menu"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isMenuOpen ? 'x' : 'menu'}
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMenuOpen ? (
                    <X className="h-6 w-6 text-gray-800" />
                  ) : (
                    <Menu className="h-6 w-6 text-gray-800" />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={toggleMenu}
            />
          )}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg z-40"
              >
                <div className="flex flex-col space-y-2 p-4">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0, transition: { delay: i * 0.1 } }}
                    >
                      <Link
                        href={link.href}
                        className="text-base font-medium text-gray-800 hover:text-accent transition-colors duration-300 py-3 px-4 rounded-md hover:bg-gray-50 block"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: navLinks.length * 0.1 } }}
                  >
                    <Link href="/contact" className="w-full mt-4" onClick={() => setIsMenuOpen(false)}>
                      <RippleButton className="w-full">
                        Book Appointment
                      </RippleButton>
                    </Link>
                  </motion.div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
      </motion.header>
    </>
  )
}
