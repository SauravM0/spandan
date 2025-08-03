'use client'

import { motion } from 'framer-motion'
import { Shield, Award, Users, Clock } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

export default function TrustSignals() {
  const trustBadges = [
    {
      icon: Shield,
      title: 'ISO Certified Lab',
      description: 'Quality assured testing'
    },
    {
      icon: Award,
      title: 'NABL Accredited',
      description: 'Government recognized'
    },
    {
      icon: Users,
      title: 'Expert Doctors',
      description: '15+ years experience'
    },
    {
      icon: Clock,
      title: 'Quick Reports',
      description: 'Same day results'
    }
  ]

  const stats = [
    { number: 1000, suffix: '+', label: 'Happy Patients' },
    { number: 110, suffix: '+', label: 'Lab Tests' },
    { number: 15, suffix: '+', label: 'Years Experience' },
    { number: 24, suffix: '/7', label: 'Emergency Support' }
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            Why Choose Spandan Clinic?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  <motion.div
                    className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                    {badge.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {badge.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
