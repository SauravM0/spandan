'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function DynamicGreeting() {
  const [greeting, setGreeting] = useState('')
  const [location, setLocation] = useState('')

  useEffect(() => {
    const getTimeBasedGreeting = () => {
      const hour = new Date().getHours()
      if (hour < 12) return 'Good morning'
      if (hour < 17) return 'Good afternoon'
      return 'Good evening'
    }

    const getDayMessage = () => {
      const day = new Date().toLocaleDateString('en-US', { weekday: 'long' })
      const messages = {
        Monday: 'Start your week with good health!',
        Tuesday: 'Time for a health check?',
        Wednesday: 'Midweek wellness check!',
        Thursday: 'Almost weekend—stay healthy!',
        Friday: 'End the week on a healthy note!',
        Saturday: 'Weekend wellness time!',
        Sunday: 'Sunday self-care is important!'
      }
      return messages[day as keyof typeof messages] || 'Ready to check your health?'
    }

    // Simple location detection (in a real app, you might use geolocation API)
    const getLocation = () => {
      // Default to Pune since it's a local clinic
      return 'Pune visitor'
    }

    const timeGreeting = getTimeBasedGreeting()
    const dayMessage = getDayMessage()
    const userLocation = getLocation()

    setGreeting(`${timeGreeting}, ${userLocation}! ${dayMessage}`)
    setLocation(userLocation)
  }, [])

  if (!greeting) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg mb-6 border-l-4 border-accent"
    >
      <p className="text-gray-700 font-medium">
        {greeting}
      </p>
    </motion.div>
  )
}
