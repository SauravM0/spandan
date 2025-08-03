'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Accessibility, Eye, Type, Volume2 } from 'lucide-react'

export default function AccessibilityTools() {
  const [isOpen, setIsOpen] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [fontSize, setFontSize] = useState('normal')
  const [announcements, setAnnouncements] = useState(true)

  useEffect(() => {
    const savedContrast = localStorage.getItem('high-contrast') === 'true'
    const savedFontSize = localStorage.getItem('font-size') || 'normal'
    
    setHighContrast(savedContrast)
    setFontSize(savedFontSize)
    
    if (savedContrast) {
      document.documentElement.classList.add('high-contrast')
    }
    document.documentElement.classList.add(`font-size-${savedFontSize}`)
  }, [])

  const toggleHighContrast = () => {
    const newValue = !highContrast
    setHighContrast(newValue)
    localStorage.setItem('high-contrast', newValue.toString())
    
    if (newValue) {
      document.documentElement.classList.add('high-contrast')
      announceToScreenReader('High contrast mode enabled')
    } else {
      document.documentElement.classList.remove('high-contrast')
      announceToScreenReader('High contrast mode disabled')
    }
  }

  const changeFontSize = (size: string) => {
    document.documentElement.classList.remove(`font-size-${fontSize}`)
    
    setFontSize(size)
    localStorage.setItem('font-size', size)
    
    document.documentElement.classList.add(`font-size-${size}`)
    announceToScreenReader(`Font size changed to ${size}`)
  }

  const announceToScreenReader = (message: string) => {
    if (!announcements) return
    
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  return (
    <>
      <motion.div
        className="fixed top-1/2 right-0 transform -translate-y-1/2 z-50"
        initial={{ x: 100 }}
        animate={{ x: isOpen ? 0 : 80 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-primary text-white p-3 rounded-l-lg shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Accessibility tools"
        >
          <Accessibility className="h-6 w-6" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed top-1/2 right-0 transform -translate-y-1/2 z-40 bg-white rounded-l-xl shadow-xl border-l border-t border-b p-6 w-80"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
              <Accessibility className="h-5 w-5 mr-2 text-primary" />
              Accessibility Options
            </h3>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <Eye className="h-4 w-4 mr-2" />
                  High Contrast
                </label>
                <motion.button
                  onClick={toggleHighContrast}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                    highContrast ? 'bg-primary' : 'bg-gray-200'
                  }`}
                  whileTap={{ scale: 0.95 }}
                  aria-pressed={highContrast}
                  aria-label="Toggle high contrast mode"
                >
                  <motion.span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-lg`}
                    animate={{ x: highContrast ? 24 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>
              <p className="text-xs text-gray-500">
                Increases contrast for better visibility
              </p>
            </div>

            <div className="mb-6">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-3">
                <Type className="h-4 w-4 mr-2" />
                Font Size
              </label>
              <div className="flex space-x-2">
                {[
                  { size: 'small', label: 'A' },
                  { size: 'normal', label: 'A' },
                  { size: 'large', label: 'A' }
                ].map((option, index) => (
                  <motion.button
                    key={option.size}
                    onClick={() => changeFontSize(option.size)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                      fontSize === option.size
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    style={{ 
                      fontSize: index === 0 ? '12px' : index === 1 ? '16px' : '20px'
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-pressed={fontSize === option.size}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <Volume2 className="h-4 w-4 mr-2" />
                  Announcements
                </label>
                <motion.button
                  onClick={() => setAnnouncements(!announcements)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                    announcements ? 'bg-primary' : 'bg-gray-200'
                  }`}
                  whileTap={{ scale: 0.95 }}
                  aria-pressed={announcements}
                  aria-label="Toggle screen reader announcements"
                >
                  <motion.span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-lg`}
                    animate={{ x: announcements ? 24 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>
              <p className="text-xs text-gray-500">
                Audio feedback for screen readers
              </p>
            </div>

            <motion.button
              onClick={() => {
                setHighContrast(false)
                setFontSize('normal')
                setAnnouncements(true)
                document.documentElement.classList.remove('high-contrast')
                document.documentElement.className = document.documentElement.className.replace(/font-size-\\w+/g, '')
                document.documentElement.classList.add('font-size-normal')
                localStorage.removeItem('high-contrast')
                localStorage.removeItem('font-size')
                announceToScreenReader('Accessibility settings reset to default')
              }}
              className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Reset to Default
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-live="polite" aria-atomic="true" className="sr-only"></div>
    </>
  )
}