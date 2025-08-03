import { Metadata } from 'next'
// Temporary comment to trigger re-evaluation
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Comprehensive healthcare services including diagnostic packages, lab tests, and expert medical consultation at Spandan Super Speciality Clinic.',
}

export default function ServicesPage() {
  const services = [
    {
      iconName: 'Package',
      title: 'Health Packages',
      description: 'Comprehensive health checkup packages for all age groups',
      href: '/services/packages',
      features: ['Basic Health Checkup', 'Comprehensive Package', 'Women Wellness', 'Heart Health', 'Diabetes Monitoring']
    },
    {
      iconName: 'TestTube',
      title: 'Lab Testing',
      description: '110+ comprehensive lab tests with same-day reports',
      href: '/services/tests',
      features: ['Blood Tests', 'Urine Analysis', 'Biochemistry', 'Microbiology', 'Pathology']
    },
    {
      iconName: 'Heart',
      title: 'Diagnostic Services',
      description: 'Advanced diagnostic facilities with modern equipment',
      href: '/services',
      features: ['ECG', '2D Echo', 'X-Ray', 'Ultrasound', 'Stress Testing']
    },
    {
      iconName: 'Activity',
      title: 'Medical Consultation',
      description: 'Expert consultation with experienced doctors',
      href: '/team',
      features: ['General Medicine', 'Diabetes Care', 'Hypertension Management', 'Preventive Care', 'Follow-up Consultations']
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">
              Our Services
            </h2>
            <p className="text-white leading-relaxed font-roboto">
              Our wide range of healthcare services provides comprehensive care using modern diagnostics and high-quality medical expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} hover className={`${index % 2 === 0 ? 'bg-primary/5' : 'bg-secondary/5'} hover:shadow-lg transition-all duration-300`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Icon iconName={service.iconName} size="xl" color="primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-3">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-foreground mb-6 leading-relaxed font-roboto">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h4 className="font-semibold text-primary mb-4">What we offer:</h4>
                  <ul className="space-y-2 list-dot-accent">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-foreground font-roboto">
                        <span className="text-accent mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={service.href}>
                  <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white">
                    Learn More
                    <span className="ml-2">→</span>
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Book an Appointment?
          </h2>
          <p className="text-white mb-8 max-w-2xl mx-auto font-body">
            Our experienced medical team is here to provide you with the best healthcare services. Contact us today to schedule your visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg">
                Book Appointment
              </Button>
            </Link>
            <Link href="/team">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-clinic-primary">
                Meet Our Doctors
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
