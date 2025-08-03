'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Phone, MessageCircle, X } from 'lucide-react'
import { Icon } from './ui/Icon'
import { useState } from 'react'

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    {
      icon: Calendar,
      label: 'Book Appointment',
      href: '/contact',
      color: 'bg-primary hover:bg-primary/90',
      delay: 0.1
    },
    {
      icon: Phone,
      label: 'Call Us',
      href: 'tel:+919876543210',
      color: 'bg-secondary hover:bg-secondary/90',
      delay: 0.2
    },
    {
      icon: MessageCircle,
      label: 'Chat Support',
      href: '/contact',
      color: 'bg-accent hover:bg-accent/90',
      delay: 0.3
    }
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="absolute bottom-16 right-0 flex flex-col space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {actions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, y: 20, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  y: 0, 
                  opacity: 1,
                  transition: { 
                    delay: action.delay,
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                  }
                }}
                exit={{ 
                  scale: 0, 
                  y: 10, 
                  opacity: 0,
                  transition: { delay: (actions.length - index) * 0.1 }
                }}
                whileHover={{ 
                  scale: 1.1,
                  x: -5,
                  transition: { type: "spring", stiffness: 400, damping: 17 }
                }}
                whileTap={{ scale: 0.9 }}
              >
                <Link href={action.href}>
                  <motion.div
                    className={`${action.color} text-white p-3 rounded-full shadow-lg backdrop-blur-sm border border-white/20 group`}
                    whileHover={{
                      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                      y: -2
                    }}
                  >
                    <action.icon className="w-5 h-5" />
                    
                    {/* Tooltip */}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      {action.label}
                      <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fab-3d bg-primary text-white p-4 rounded-full shadow-lg border border-white/20 backdrop-blur-sm"
        whileHover={{
          scale: 1.1,
          boxShadow: '0 12px 30px rgba(0, 82, 204, 0.3)',
          y: -3
        }}
        whileTap={{ scale: 0.9 }}
        animate={{
          rotate: isOpen ? 45 : 0,
          backgroundColor: isOpen ? '#dc2626' : '#0052CC'
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 30,
          backgroundColor: { duration: 0.3 }
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <Calendar className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white/20"
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ 
            scale: isOpen ? [1, 1.5] : 1, 
            opacity: isOpen ? [0.8, 0] : 0.8 
          }}
          transition={{ duration: 0.6, repeat: isOpen ? Infinity : 0 }}
        />
      </motion.button>
    </div>
  )
}
