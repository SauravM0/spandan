'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Icon } from './ui/Icon';
import { DiagnosticPackage } from '@/data/packages'; // Import DiagnosticPackage interface

interface FeaturedPackagesProps {
  packages: DiagnosticPackage[];
}

export default function FeaturedPackages({ packages }: FeaturedPackagesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section className="py-16 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Featured Health Packages
          </h2>
          <p className="text-foreground max-w-2xl mx-auto font-body">
            Comprehensive health checkup packages designed for your wellbeing
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {packages.map((pkg) => {
            return (
              <motion.div key={pkg.slug} className="overflow-hidden" variants={itemVariants}>
                <Card hover className="overflow-hidden">
                  <div className="relative">
                    <div className="bg-primary h-48 flex items-center justify-center rounded-lg">
                      <div className="text-center text-white">
                        <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
                        <p className="font-marathi text-sm opacity-90">{pkg.marathiTitle}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-text-secondary mb-4 font-body">{pkg.description}</p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-text-secondary">
                          <Icon iconName="CheckCircle" size="sm" color="primary" className="mr-1" />
                          <span>{pkg.testsIncluded.length} Tests</span>
                        </div>
                        <div className="flex items-center text-sm text-text-secondary">
                          <Icon iconName="Clock" size="sm" color="primary" className="mr-1" />
                          <span>{pkg.reportDelivery}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-text-primary mb-2">Package Includes:</h4>
                      <ul className="space-y-1 list-dot-accent">
                        {pkg.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="text-sm text-text-secondary flex items-center font-body">
                            {feature}
                          </li>
                        ))}
                        {pkg.features.length > 3 && (
                          <li className="text-sm text-primary font-body">+ {pkg.features.length - 3} more tests</li>
                        )}
                      </ul>
                    </div>

                    <div className="flex space-x-3">
                      <Button
                        asChild
                        variant="primary"
                        className="w-full flex-1"
                      >
                        <Link href={`/services/packages/${pkg.slug}`}>
                          View Details
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full flex-1"
                      >
                        <Link href="/contact">
                          Book Now
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Link href="/services/packages">
            <Button size="lg">
              View All Packages
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
