'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/Card';
import { Icon } from './ui/Icon';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      quote: 'Excellent service and professional staff. The doctors are very knowledgeable and caring.',
      rating: 5,
      service: 'Health Checkup'
    },
    {
      name: 'Rajesh Patel',
      quote: 'Quick and accurate lab results. The facility is clean and well-maintained.',
      rating: 5,
      service: 'Lab Tests'
    },
    {
      name: 'Anita Desai',
      quote: 'Dr. Pratibha is amazing! She took time to explain everything clearly.',
      rating: 5,
      service: 'Consultation'
    }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="py-12 bg-background" ref={ref}>
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            What Our Patients Say
          </h2>
          <p className="text-foreground max-w-2xl mx-auto font-body">
            Read testimonials from our satisfied patients
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card hover className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Icon key={i} iconName="Star" size="md" color="accent" className="mr-1" />
                  ))}
                </div>
                <blockquote className="text-base italic mb-4 text-text-secondary">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-semibold text-lg text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-secondary">{testimonial.service}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
