'use client'

import Image from 'next/image'
import { teamMembers, getDoctors, getStaff } from '@/data/team'
import { Phone, Mail, ArrowRight, Award, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { RippleButton } from '@/components/ui/RippleButton'
import { Icon } from '@/components/ui/Icon'
import StructuredData from '@/components/StructuredData'

export default function TeamPage() {
  const doctors = getDoctors();
  const staff = getStaff();

  return (
    <>
      <StructuredData type="MedicalOrganization" />
      
      <div className="min-h-screen">
        {/* Enhanced Hero Section */}
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-500 z-10"></div>
          </div>
          
          <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 text-center z-20 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-bold text-white mb-4">
                Our Medical Team
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                Meet our dedicated professionals committed to your health and wellbeing
              </p>
            </motion.div>
          </div>
          
          {/* Decorative wave at bottom */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg 
              className="w-full h-20 text-white" 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none"
            >
              <path 
                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                fill="currentColor"
              ></path>
            </svg>
          </div>
        </section>

        {/* Enhanced Doctors Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Our Doctors
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experienced physicians dedicated to your health and wellbeing
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 perspective-1000">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  className="preserve-3d h-96"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="profile-card-3d group relative w-full h-full max-w-md mx-auto"
                    whileHover={{
                      rotateY: 180,
                      scale: 1.05,
                      transition: { duration: 0.6, ease: "easeInOut" }
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front of Card */}
                    <Card className="profile-card-front medical-card-3d absolute inset-0 w-full h-full backface-hidden">
                      <div className="flex flex-col h-full items-center justify-center p-6">
                        {/* Doctor Photo */}
                        <motion.div 
                          className="relative w-32 h-32 mx-auto mb-4"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-bold text-white shadow-2xl border-4 border-white/20">
                            {doctor.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          
                          {/* Floating elements */}
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full animate-pulse"></div>
                          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-secondary rounded-full animate-bounce"></div>
                        </motion.div>
                        
                        {/* Doctor Basic Info */}
                        <div className="text-center mb-4">
                          <motion.h3 
                            className="text-xl font-bold text-foreground mb-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            {doctor.name}
                          </motion.h3>
                          <p className="text-primary font-semibold mb-2">
                            {doctor.role}
                          </p>
                          <p className="text-sm text-muted-foreground mb-3">
                            {doctor.qualification}
                          </p>
                          <div className="flex items-center justify-center space-x-2">
                            <Icon iconName="Star" size="sm" color="accent" />
                            <span className="text-sm font-semibold text-accent">{doctor.experience}</span>
                          </div>
                        </div>
                        
                        {/* Hover hint */}
                        <motion.div 
                          className="text-xs text-muted-foreground opacity-60 text-center"
                          animate={{ opacity: [0.6, 1, 0.6] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          Hover to see more details
                        </motion.div>
                      </div>
                    </Card>
                    
                    {/* Back of Card */}
                    <Card className="profile-card-back medical-card-3d absolute inset-0 w-full h-full backface-hidden transform rotate-y-180">
                      <div className="flex flex-col h-full justify-center p-6">
                        <div className="text-center mb-4">
                          <h3 className="text-lg font-bold text-foreground mb-2">
                            {doctor.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                            {doctor.bio.length > 200 ? doctor.bio.substring(0, 200) + '...' : doctor.bio}
                          </p>
                        </div>
                        
                        {/* Achievements */}
                        {doctor.achievements && (
                          <div className="mb-4">
                            <h4 className="font-semibold text-foreground mb-3 text-sm flex items-center justify-center">
                              <Award className="h-4 w-4 mr-1 text-accent" />
                              Key Achievements
                            </h4>
                            <ul className="space-y-2">
                              {doctor.achievements.slice(0, 4).map((achievement, idx) => (
                                <motion.li 
                                  key={idx} 
                                  className="text-xs text-muted-foreground flex items-center"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                >
                                  <Icon iconName="CheckCircle" size="xs" color="accent" className="mr-2 flex-shrink-0" />
                                  {achievement}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        )}
                        
                        {/* Contact Button */}
                        <div className="mt-auto">
                          <Link href="/contact">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <RippleButton 
                                className="btn-3d w-full text-sm"
                              >
                                Contact Dr. {doctor.name.split(' ')[1] || doctor.name.split(' ')[0]}
                              </RippleButton>
                            </motion.div>
                          </Link>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Support Staff Section */}
        {staff.length > 0 && (
          <section className="py-16 lg:py-20 bg-gray-50">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6">
              <motion.div 
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Support Staff
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Our dedicated support team ensuring smooth healthcare delivery
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {staff.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card 
                      hover 
                      className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow text-center h-full"
                    >
                      {/* Staff Photo */}
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-2xl font-bold text-secondary border-2 border-white shadow-md">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                      
                      {/* Staff Info */}
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-primary font-semibold text-sm mb-2">
                        {member.role}
                      </p>
                      
                      {/* Shortened Bio */}
                      <p className="text-xs text-gray-600 leading-relaxed mb-3">
                        {member.bio.length > 80 ? member.bio.substring(0, 80) + '...' : member.bio}
                      </p>
                      
                      {/* Qualifications */}
                      <div className="text-xs text-gray-500 space-y-1">
                        <p>
                          <strong>Experience:</strong> {member.experience}
                        </p>
                        <p>
                          <strong>Qualification:</strong> {member.qualification.length > 30 ? member.qualification.substring(0, 30) + '...' : member.qualification}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Enhanced CTA Section */}
        <section className="py-16 lg:py-24 bg-indigo-700 text-white">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">
                Schedule Your Consultation
              </h2>
              <p className="text-base text-white/90 mb-8 max-w-2xl mx-auto">
                Ready to meet our experienced medical team? Book your appointment today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact">
                  <RippleButton 
                    className="bg-accent text-white px-8 py-3 rounded-lg shadow-md hover:shadow-lg hover:bg-accent/90 transition-all"
                  >
                    Book Appointment
                  </RippleButton>
                </Link>
                <a
                  href="tel:+919876543210"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  or call +91-9876543210
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
