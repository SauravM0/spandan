'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Parallax } from 'react-scroll-parallax'
import { RippleButton } from './ui/RippleButton'
import { Card } from './ui/Card'
import { Icon } from './ui/Icon'
import AnimatedCounter from './AnimatedCounter'

interface FeatureItem {
  iconName: string
  title: string
  description: string
  count?: number
  suffix?: string
}

export default function Hero() {
  const features: FeatureItem[] = [
    {
      iconName: 'Shield',
      title: 'Expert Care',
      description: '15+ years of medical excellence'
    },
    {
      iconName: 'Users',
      title: 'Trusted by',
      description: 'Happy patients',
      count: 1000,
      suffix: '+'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10
      }
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-neutral-100 to-neutral-200 text-foreground overflow-hidden min-h-screen flex items-center">
      {/* Multiple 3D Parallax Background Layers */}
      <Parallax speed={-20}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"></div>
      </Parallax>
      
      <Parallax speed={-15}>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-accent/3 to-transparent"></div>
      </Parallax>
      
      <Parallax speed={-10}>
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float-gentle"></div>
      </Parallax>
      
      <Parallax speed={-5}>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-secondary/8 rounded-full blur-2xl animate-float-gentle" style={{animationDelay: '1s'}}></div>
      </Parallax>
      
      <motion.div 
        className="relative container mx-auto max-w-7xl px-4 sm:px-6 py-20 lg:py-32"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Content */}
          <motion.div className="space-y-8 lg:col-span-7" variants={itemVariants}>
            <div className="space-y-4">
              <motion.h1 
                className="text-5xl sm:text-6xl font-bold leading-tight"
                variants={itemVariants}
              >
                Stay Healthy,
              </motion.h1>
              <motion.h2 
                className="text-3xl sm:text-4xl font-semibold leading-snug text-primary"
              >
                Stay Happy
              </motion.h2>
              <motion.p 
                className="text-base sm:text-lg leading-relaxed text-text-secondary max-w-xl"
                variants={itemVariants}
              >
                Comprehensive healthcare services with modern diagnostic facilities, 
                expert medical consultation, and personalized care for you and your family.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <RippleButton 
                    size="lg" 
                    className="btn-3d w-full sm:w-auto"
                  >
                    Book Appointment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </RippleButton>
                </motion.div>
              </Link>
              
              <Link href="/services">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <RippleButton 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto border-primary text-primary bg-transparent hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    Our Services
                  </RippleButton>
                </motion.div>
              </Link>
            </motion.div>

            {/* Features */}
            <motion.div 
              className="grid sm:grid-cols-2 gap-6 pt-8"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    delayChildren: 0.8,
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center space-x-3"
                  variants={{
                    hidden: { x: -20, opacity: 0 },
                    visible: { x: 0, opacity: 1 }
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="bg-white/20 p-3 rounded-full"
                    whileHover={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                      rotate: 360 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon iconName={feature.iconName} size="lg" color="white" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-sm text-white">
                      {feature.title}
                      {feature.count && (
                        <span className="block">
                          <AnimatedCounter 
                            end={feature.count} 
                            suffix={feature.suffix || ''}
                            className="text-accent font-bold"
                          />
                        </span>
                      )}
                    </h3>
                    <p className="text-white text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Modern 3D Medical Card */}
          <motion.div 
            className="relative lg:col-span-5"
            variants={itemVariants}
          >
            <Parallax speed={5}>
              <motion.div 
                className="medical-card-3d backdrop-blur-sm"
                whileHover={{ 
                  scale: 1.03,
                  rotateY: 5,
                  rotateX: 5,
                  transition: { type: "spring", stiffness: 300, damping: 30 }
                }}
                animate={{ 
                  boxShadow: [
                    '0 20px 40px rgba(0, 82, 204, 0.1)',
                    '0 25px 45px rgba(0, 196, 255, 0.15)',
                    '0 20px 40px rgba(0, 82, 204, 0.1)'
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Card shadow="large" padding="lg" className="bg-white/95 backdrop-blur-md border border-white/20">
                  <div className="text-center text-foreground"> {/* Changed text-neutral to text-foreground */}
                    <motion.h3
                      className="text-2xl font-bold mb-4"
                      animate={{ color: ['rgb(var(--color-primary))', 'rgb(var(--color-secondary))', 'rgb(var(--color-accent))', 'rgb(var(--color-primary))'] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      Quick Health Check
                    </motion.h3>
                    <motion.div 
                      className="space-y-4"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: {
                            delayChildren: 1,
                            staggerChildren: 0.2
                          }
                        }
                      }}
                    >
                      {[
                        { text: 'Complete Blood Count', price: '₹300 - Same day report', bg: 'bg-primary/10', color: 'text-primary' },
                        { text: 'Diabetes Panel', price: '₹400 - Fasting required', bg: 'bg-secondary/10', color: 'text-secondary' },
                        { text: 'Basic Health Package', price: '₹1200 - Comprehensive', bg: 'bg-accent/10', color: 'text-accent' }
                      ].map((item, index) => (
                        <motion.div 
                          key={index}
                          className={`${item.bg} p-4 rounded-lg`}
                          variants={{
                            hidden: { x: 30, opacity: 0 },
                            visible: { x: 0, opacity: 1 }
                          }}
                          whileHover={{ scale: 1.03, y: -2 }}
                        >
                          <p className={`font-semibold ${item.color}`}>✓ {item.text}</p>
                          <p className="text-sm text-muted-foreground font-body">{item.price}</p> {/* Changed text-gray-600 to text-muted-foreground */}
                        </motion.div>
                      ))}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.8 }}
                      className="mt-6"
                    >
                      <Link href="/services/packages">
                        <RippleButton>
                          View All Packages
                        </RippleButton>
                      </Link>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            </Parallax>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
