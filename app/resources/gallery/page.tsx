import { Metadata } from 'next'
import Link from 'next/link';
import Image from 'next/image';
import { Camera, Building, Users, Activity, Heart, TestTube } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'View our modern clinic facilities, advanced medical equipment, and professional team at Spandan Super Speciality Clinic.',
}

export default function GalleryPage() {
  const galleryCategories = [
    {
      id: 'clinic',
      title: 'Clinic Facilities',
      description: 'Modern, comfortable spaces designed for patient care',
      iconName: 'Building',
      count: 12,
      color: 'bg-clinic-primary'
    },
    {
      id: 'equipment',
      title: 'Medical Equipment',
      description: 'State-of-the-art diagnostic and treatment equipment',
      iconName: 'Activity',
      count: 8,
      color: 'bg-clinic-secondary'
    },
    {
      id: 'team',
      title: 'Our Team',
      description: 'Meet our dedicated medical professionals',
      iconName: 'Users',
      count: 6,
      color: 'bg-clinic-accent'
    },
    {
      id: 'lab',
      title: 'Laboratory',
      description: 'Advanced lab facilities for accurate testing',
      iconName: 'TestTube',
      count: 5,
      color: 'bg-clinic-neutral'
    }
  ]

  const galleryImages = [
    // Clinic Facilities
    {
      id: 1,
      category: 'clinic',
      title: 'Reception Area',
      description: 'Comfortable and welcoming reception area for patients',
      image: 'https://images.unsplash.com/photo-1556742044-1a53a2e8b0c9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'Modern clinic reception area with a smiling receptionist'
    },
    {
      id: 2,
      category: 'clinic',
      title: 'Consultation Room',
      description: 'Private consultation room with modern amenities',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A bright and clean doctor consultation room with a desk and chairs'
    },
    {
      id: 3,
      category: 'clinic',
      title: 'Waiting Area',
      description: 'Spacious and comfortable waiting area for patients',
      image: 'https://images.unsplash.com/photo-1580231969038-4537b3a64843?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A spacious and modern clinic waiting area with comfortable chairs'
    },
    {
      id: 4,
      category: 'clinic',
      title: 'Entrance',
      description: 'Main entrance of Spandan Super Speciality Clinic',
      image: 'https://images.unsplash.com/photo-1616599538818-a29b0a7e0bde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'The modern and welcoming entrance of a clinic building'
    },

    // Medical Equipment
    {
      id: 5,
      category: 'equipment',
      title: 'ECG Machine',
      description: 'Advanced ECG machine for cardiac monitoring',
      image: 'https://images.unsplash.com/photo-1629439183998-3c58a5a8a4a6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A modern ECG machine with a screen showing a heartbeat'
    },
    {
      id: 6,
      category: 'equipment',
      title: '2D Echo Machine',
      description: 'High-resolution 2D echocardiography system',
      image: 'https://images.unsplash.com/photo-1581092916483-7a4b37a7a0e8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A 2D echocardiography machine with a probe and screen'
    },
    {
      id: 7,
      category: 'equipment',
      title: 'Digital X-Ray',
      description: 'Digital radiography system for clear imaging',
      image: 'https://images.unsplash.com/photo-1605906231693-4151b5a8a3c2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A digital X-ray machine in a modern medical facility'
    },
    {
      id: 8,
      category: 'equipment',
      title: 'Ultrasound Machine',
      description: 'Advanced ultrasound system for diagnostic imaging',
      image: 'https://images.unsplash.com/photo-1581092916483-7a4b37a7a0e8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A modern ultrasound machine with a screen and probe'
    },

    // Team Photos
    {
      id: 9,
      category: 'team',
      title: 'Dr. Pratibha Pawal',
      description: 'Chief Medical Officer & Founder',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A friendly and professional female doctor in a white coat'
    },
    {
      id: 10,
      category: 'team',
      title: 'Dr. Tukaram Aute',
      description: 'Consultant Physician',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A smiling and confident male doctor in a blue shirt'
    },
    {
      id: 11,
      category: 'team',
      title: 'Lab Team',
      description: 'Our dedicated laboratory staff',
      image: 'https://images.unsplash.com/photo-1579154286993-4a7a3b3a25a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A team of laboratory technicians working in a modern lab'
    },
    {
      id: 12,
      category: 'team',
      title: 'Medical Staff',
      description: 'Complete medical team at Spandan Clinic',
      image: 'https://images.unsplash.com/photo-1538108149393-fbb2f07c99e9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A diverse group of medical professionals standing together'
    },

    // Laboratory
    {
      id: 13,
      category: 'lab',
      title: 'Laboratory Setup',
      description: 'Modern laboratory with advanced testing equipment',
      image: 'https://images.unsplash.com/photo-1581092916483-7a4b37a7a0e8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A modern laboratory with microscopes and other equipment'
    },
    {
      id: 14,
      category: 'lab',
      title: 'Automated Analyzers',
      description: 'Automated blood chemistry analyzers',
      image: 'https://images.unsplash.com/photo-1629439183998-3c58a5a8a4a6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A close-up of an automated blood chemistry analyzer'
    },
    {
      id: 15,
      category: 'lab',
      title: 'Microscopy Section',
      description: 'Advanced microscopy for detailed analysis',
      image: 'https://images.unsplash.com/photo-1579154286993-4a7a3b3a25a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A laboratory technician looking through a microscope'
    },
    {
      id: 16,
      category: 'lab',
      title: 'Sample Processing',
      description: 'Clean and organized sample processing area',
      image: 'https://images.unsplash.com/photo-1616599538818-a29b0a7e0bde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=60',
      alt: 'A clean and organized laboratory sample processing area'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-clinic-primary to-clinic-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Clinic Gallery
            </h1>
            <p className="text-white leading-relaxed font-body">
              Explore our modern facilities, advanced medical equipment, and professional team dedicated to your healthcare.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Photo Categories
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Browse through different sections of our clinic and facilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {galleryCategories.map((category) => (
              <Card key={category.id} hover className="text-center">
                <div className={`${category.color} rounded-lg p-8 text-white`}>
                  <div className="text-center">
                    <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon iconName={category.iconName} size="xl" color="white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                    <p className="text-white text-sm mb-4 font-body">{category.description}</p>
                    <div className="bg-white/20 px-3 py-1 rounded-full inline-block">
                      <span className="text-sm font-semibold">{category.count} Photos</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-neutral">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Photo Gallery
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Take a virtual tour of our clinic facilities and equipment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
              <Card key={image.id} hover className="overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={image.image}
                    alt={image.alt}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon iconName="Camera" size="sm" color="white" />
                        <span className="text-white text-xs font-semibold uppercase tracking-wide">
                          {galleryCategories.find(cat => cat.id === image.category)?.title}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-clinic-dark mb-2">
                    {image.title}
                  </h3>
                  <p className="text-foreground text-sm leading-relaxed font-body">
                    {image.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Highlights */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Facility Highlights
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Key features that make our clinic special
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <div className="bg-clinic-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon iconName="Heart" size="2xl" color="primary" />
              </div>
              <h3 className="text-xl font-semibold text-clinic-dark mb-3">
                Patient-Centered Care
              </h3>
              <p className="text-foreground leading-relaxed font-body">
                Every aspect of our facility is designed with patient comfort and care in mind, from the welcoming reception to private consultation rooms.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="bg-clinic-secondary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon iconName="Activity" size="2xl" color="secondary" />
              </div>
              <h3 className="text-xl font-semibold text-clinic-dark mb-3">
                Advanced Technology
              </h3>
              <p className="text-foreground leading-relaxed font-body">
                We invest in the latest medical technology and equipment to ensure accurate diagnoses and effective treatments for our patients.
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="bg-clinic-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon iconName="TestTube" size="2xl" color="accent" />
              </div>
              <h3 className="text-xl font-semibold text-clinic-dark mb-3">
                Modern Laboratory
              </h3>
              <p className="text-foreground leading-relaxed font-body">
                Our state-of-the-art laboratory ensures quick, accurate test results with the highest standards of quality and precision.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-16 bg-clinic-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Experience Our Facility
          </h2>
          <p className="text-white mb-8 max-w-2xl mx-auto font-body">
            See our modern facilities in person. Schedule a visit or book your appointment to experience our quality healthcare services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Book Appointment
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-clinic-primary">
                Call Us: +91-9876543210
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}