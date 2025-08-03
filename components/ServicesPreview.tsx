'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Card } from './ui/Card'
import { RippleButton } from './ui/RippleButton'
import { Icon } from './ui/Icon'

export default function ServicesPreview() {
  const services = [
    {
      iconName: 'TestTube',
      title: 'Lab Testing',
      description: '110+ comprehensive lab tests with same-day reports',
      features: ['Blood Tests', 'Urine Analysis', 'Biochemistry', 'Microbiology'],
      href: '/services/tests'
    },
    {
      iconName: 'Heart',
      title: 'Health Packages',
      description: 'Complete health checkup packages for all age groups',
      features: ['Basic Checkup', 'Executive Package', 'Women Wellness', 'Heart Health'],
      href: '/services/packages'
    },
    {
      iconName: 'Microscope',
      title: 'Diagnostic Services',
      description: 'Advanced diagnostic facilities with modern equipment',
      features: ['ECG', '2D Echo', 'X-Ray', 'Ultrasound'],
      href: '/services'
    },
    {
      iconName: 'Activity',
      title: 'Medical Consultation',
      description: 'Expert consultation with experienced doctors',
      features: ['General Medicine', 'Diabetes Care', 'Preventive Care', 'Follow-up'],
      href: '/team'
    }
  ]

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0, rotateX: -30 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    }
  }

  const serviceColors = [
    { gradient: 'from-primary to-primary/80', accent: 'primary' },
    { gradient: 'from-secondary to-secondary/80', accent: 'secondary' },
    { gradient: 'from-accent to-accent/80', accent: 'accent' },
    { gradient: 'from-neutral-900 to-neutral-700', accent: 'white' }
  ]

  return (
    <div ref={ref}>
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-foreground max-w-2xl mx-auto font-body">
            Comprehensive healthcare services designed to meet all your medical needs
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => {
            const colorConfig = serviceColors[index % serviceColors.length];
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="group relative h-80"
                  whileHover={{
                    rotateY: 10,
                    rotateX: 5,
                    scale: 1.05,
                    transition: { 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 30 
                    }
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front of card */}
                  <Card 
                    padding="xl" 
                    className="absolute inset-0 bg-white/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500 backface-hidden"
                  >
                    {/* Animated background gradient */}
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-br ${colorConfig.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
                    />
                    
                    {/* Floating decorative elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-500" />
                    <div className="absolute bottom-4 left-4 w-6 h-6 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors duration-500" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <motion.div
                        className="bg-white/80 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/90 transition-all duration-300"
                        whileHover={{ 
                          rotate: [0, -15, 15, 0],
                          scale: 1.1,
                          transition: { duration: 0.6 }
                        }}
                      >
                        <Icon iconName={service.iconName} size="lg" color={colorConfig.accent as any} animate />
                      </motion.div>
                      
                      <motion.h3 
                        className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                      >
                        {service.title}
                      </motion.h3>
                      
                      <p className="text-muted-foreground mb-4 text-sm group-hover:text-foreground transition-colors duration-300 leading-relaxed flex-grow">
                        {service.description}
                      </p>
                      
                      {/* Feature pills */}
                      <motion.div
                        className="grid grid-cols-2 gap-1 mb-4"
                        variants={{
                          hidden: { opacity: 0 },
                          visible: {
                            opacity: 1,
                            transition: {
                              staggerChildren: 0.1
                            }
                          }
                        }}
                      >
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <motion.div
                            key={idx}
                            className="text-xs bg-white/60 backdrop-blur-sm rounded-full px-2 py-1 text-center text-muted-foreground group-hover:bg-white/80 group-hover:text-foreground transition-all duration-300"
                            variants={{
                              hidden: { scale: 0, opacity: 0 },
                              visible: { scale: 1, opacity: 1 }
                            }}
                            whileHover={{ scale: 1.05 }}
                          >
                            {feature}
                          </motion.div>
                        ))}
                      </motion.div>
                      
                      <Link href={service.href}>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <RippleButton 
                            variant="outline" 
                            className="border-primary/30 text-primary hover:bg-primary hover:text-white w-full transition-all duration-300 backdrop-blur-sm"
                          >
                            Learn More
                          </RippleButton>
                        </motion.div>
                      </Link>
                    </div>
                    
                    {/* Shine effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 -skew-x-12 rounded-2xl"
                      initial={{ x: '-100%' }}
                      whileHover={{ 
                        x: '200%',
                        transition: { duration: 0.8, ease: "easeOut" }
                      }}
                    />
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Link href="/services">
            <RippleButton size="lg">
              View All Services
            </RippleButton>
          </Link>
        </motion.div>
    </div>
  );
}
