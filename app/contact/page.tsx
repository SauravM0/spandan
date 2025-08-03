'use client'

import { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Input } from '@/components/forms/Input';
import { Label } from '@/components/forms/Label';
import { Textarea } from '@/components/forms/Textarea';
import { FormGroup } from '@/components/forms/FormGroup';
import { ErrorMessage } from '@/components/forms/ErrorMessage';
import { Card } from '@/components/ui/Card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const appointmentSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  email: z.string().email('Invalid email address'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  serviceRequired: z.enum(['consultation', 'lab-test', 'health-checkup', 'follow-up']),
  doctorPreference: z.string().optional(),
  additionalMessage: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.fullName,
          phone: data.phoneNumber,
          email: data.email,
          preferredDate: data.preferredDate,
          preferredTime: data.preferredTime,
          appointmentType: data.serviceRequired,
          doctorPreference: data.doctorPreference,
          message: data.additionalMessage,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Contact Us
            </h2>
            <p className="text-white leading-relaxed font-roboto">
              Get in touch with us to book appointments, ask questions, or learn more about our services.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Get in Touch
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-clinic-primary/10 p-3 rounded-full">
                    <Icon iconName="MapPin" size="lg" color="primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Visit Our Clinic</h3>
                    <p className="text-foreground font-body">
                      123 Main Street<br />
                      Pune, Maharashtra 411001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-clinic-primary/10 p-3 rounded-full">
                    <Icon iconName="Phone" size="lg" color="primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
                    <div className="space-y-1 text-foreground font-body">
                      <p><strong>Medical Consultation:</strong> +91-9876543210</p>
                      <p><strong>Lab Services:</strong> +91-9876543211</p>
                      <p><strong>Appointments:</strong> +91-9876543212</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-clinic-primary/10 p-3 rounded-full">
                    <Icon iconName="Mail" size="lg" color="primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
                    <div className="space-y-1 text-foreground font-body">
                      <p>info@spandanclinic.com</p>
                      <p>appointments@spandanclinic.com</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-clinic-primary/10 p-3 rounded-full">
                    <Icon iconName="Clock" size="lg" color="primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Operating Hours</h3>
                    <div className="space-y-1 text-foreground font-body">
                      <p><strong>Monday - Saturday:</strong> 8:00 AM - 7:00 PM</p>
                      <p><strong>Sunday:</strong> Emergency Services Only</p>
                      <p><strong>Lab Timing:</strong> 7:00 AM - 6:00 PM (Mon-Sat)</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-clinic-primary/10 p-3 rounded-full">
                    <Icon iconName="CreditCard" size="lg" color="primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Payment Methods</h3>
                    <div className="space-y-1 text-foreground font-body">
                      <p>Cash, Credit/Debit Cards</p>
                      <p>PhonePe, Google Pay, Paytm</p>
                      <p>Insurance Accepted</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Form */}
            <div>
            <Card hover className="bg-neutral">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Book an Appointment
                </h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <FormGroup>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input id="fullName" type="text" placeholder="Enter your full name" {...register('fullName')} />
                    {errors.fullName && <ErrorMessage>{errors.fullName.message}</ErrorMessage>}
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input id="phoneNumber" type="tel" placeholder="+91-XXXXXXXXXX" {...register('phoneNumber')} />
                    {errors.phoneNumber && <ErrorMessage>{errors.phoneNumber.message}</ErrorMessage>}
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" {...register('email')} />
                    {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                  </FormGroup>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormGroup>
                      <Label htmlFor="preferredDate">Preferred Date *</Label>
                      <Input id="preferredDate" type="date" {...register('preferredDate')} />
                      {errors.preferredDate && <ErrorMessage>{errors.preferredDate.message}</ErrorMessage>}
                    </FormGroup>
                    <FormGroup>
                      <Label htmlFor="preferredTime">Preferred Time *</Label>
                      <select id="preferredTime" className="w-full px-4 py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-accent" {...register('preferredTime')}>
                        <option value="">Select Time</option>
                        <option value="9:00-10:00">9:00 AM - 10:00 AM</option>
                        <option value="10:00-11:00">10:00 AM - 11:00 AM</option>
                        <option value="11:00-12:00">11:00 AM - 12:00 PM</option>
                        <option value="14:00-15:00">2:00 PM - 3:00 PM</option>
                        <option value="15:00-16:00">3:00 PM - 4:00 PM</option>
                        <option value="16:00-17:00">4:00 PM - 5:00 PM</option>
                        <option value="17:00-18:00">5:00 PM - 6:00 PM</option>
                      </select>
                      {errors.preferredTime && <ErrorMessage>{errors.preferredTime.message}</ErrorMessage>}
                    </FormGroup>
                  </div>

                  <FormGroup>
                    <Label htmlFor="serviceRequired">Service Required *</Label>
                    <select id="serviceRequired" className="w-full px-4 py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-accent" {...register('serviceRequired')}>
                      <option value="">Select Service</option>
                      <option value="consultation">Medical Consultation</option>
                      <option value="lab-test">Lab Testing</option>
                      <option value="health-checkup">Health Checkup Package</option>
                      <option value="follow-up">Follow-up Consultation</option>
                    </select>
                    {errors.serviceRequired && <ErrorMessage>{errors.serviceRequired.message}</ErrorMessage>}
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="doctorPreference">Doctor Preference</Label>
                    <select id="doctorPreference" className="w-full px-4 py-3 rounded-lg border border-input focus:outline-none focus:ring-2 focus:ring-accent" {...register('doctorPreference')}>
                      <option value="">No Preference</option>
                      <option value="dr-pratibha">Dr. Pratibha Pawal</option>
                      <option value="dr-tukaram">Dr. Tukaram Aute</option>
                    </select>
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="additionalMessage">Additional Message</Label>
                    <Textarea id="additionalMessage" placeholder="Please describe your health concerns or any specific requirements..." {...register('additionalMessage')} />
                  </FormGroup>

                  <Button type="submit" variant="primary" className="w-full py-4 font-semibold bg-primary text-white hover:bg-primary/90" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                  </Button>

                  {submitStatus === 'success' && (
                    <p className="text-green-600 text-center">
                      Your appointment request has been submitted successfully! We will contact you shortly.
                    </p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-red-600 text-center">
                      There was an error submitting your request. Please try again later or contact us directly.
                    </p>
                  )}

                  <p className="text-sm text-foreground text-center font-body">
                    * Required fields. We will contact you within 24 hours to confirm your appointment.
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Emergency Services
            </h2>
            <p className="text-red-800 mb-6">
              For medical emergencies, please call immediately or visit our clinic directly.
            </p>
            <a href="tel:+919876543210">
              <Button variant="destructive" size="lg" className="font-semibold">
                Call Emergency: +91-9876543210
              </Button>
            </a>
            <p className="text-red-700 mt-4 text-sm">
              Available 24/7 for genuine medical emergencies
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
