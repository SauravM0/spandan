"use client"

import Link from 'next/link'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/Card';
import { Icon } from './ui/Icon';

export default function QuickActions() {
  const actions = [
    {
      title: 'Book Appointment',
      description: 'Schedule your visit with our doctors',
      iconName: 'Calendar',
      href: '/contact',
      color: 'bg-primary'
    },
    {
      title: 'Lab Tests',
      description: 'Browse our complete test catalog',
      iconName: 'FileText',
      href: '/services/tests',
      color: 'bg-secondary'
    },
    {
      title: 'Our Team',
      description: 'Meet our medical professionals',
      iconName: 'Users',
      href: '/team',
      color: 'bg-accent'
    },
    {
      title: 'Contact Us',
      description: 'Get in touch for any queries',
      iconName: 'Phone',
      href: '/contact',
      color: 'bg-neutral'
    }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    },
  };

  const cardColors = {
    'bg-primary': { bg: 'from-primary to-primary/80', icon: 'primary' },
    'bg-secondary': { bg: 'from-secondary to-secondary/80', icon: 'secondary' },
    'bg-accent': { bg: 'from-accent to-accent/80', icon: 'accent' },
    'bg-neutral': { bg: 'from-neutral-900 to-neutral-700', icon: 'white' }
  };

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Quick Actions</h2>
          <p className="text-foreground max-w-2xl mx-auto font-body">
            Access our most requested services quickly and easily
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {actions.map((action, index) => {
            const colorConfig = cardColors[action.color as keyof typeof cardColors];
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Link href={action.href}>
                  <motion.div
                    className="group relative"
                    whileHover={{
                      scale: 1.03,
                      rotateY: 5,
                      rotateX: 5,
                      z: 50,
                      transition: { 
                        type: "spring", 
                        stiffness: 300, 
                        damping: 30 
                      }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      shadow="medium" 
                      className="medical-card-3d text-center h-40 bg-white border border-white/20 backdrop-blur-sm overflow-hidden group-hover:shadow-2xl transition-all duration-500"
                    >
                      {/* Gradient overlay that appears on hover */}
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-br ${colorConfig.bg} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      />
                      
                      {/* Floating background elements */}
                      <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors duration-500" />
                      <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary/5 rounded-full group-hover:bg-secondary/10 transition-colors duration-500" />
                      
                      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6">
                        <motion.div 
                          className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl mb-4 group-hover:bg-white/90 transition-all duration-300"
                          whileHover={{ 
                            rotate: [0, -10, 10, 0],
                            scale: 1.1,
                            transition: { duration: 0.5 }
                          }}
                        >
                          <Icon iconName={action.iconName} size="lg" color={colorConfig.icon as any} />
                        </motion.div>
                        
                        <motion.h3 
                          className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300"
                          whileHover={{ scale: 1.05 }}
                        >
                          {action.title}
                        </motion.h3>
                        
                        <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300 leading-relaxed">
                          {action.description}
                        </p>
                        
                        {/* Subtle shine effect */}
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 -skew-x-12"
                          initial={{ x: '-100%' }}
                          whileHover={{ 
                            x: '200%',
                            transition: { duration: 0.6, ease: "easeOut" }
                          }}
                        />
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
