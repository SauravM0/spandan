import { Metadata } from 'next'
import { packages } from '@/data/packages'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Health Packages',
  description: 'Explore our comprehensive health checkup packages at Spandan Super Speciality Clinic.',
}

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Health Packages</h1>
            <p className="text-white leading-relaxed font-roboto">
              Choose from our wide range of health checkup packages, designed to meet your specific needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card key={pkg.slug} className="flex flex-col">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-primary mb-2">{pkg.title}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{pkg.marathiTitle}</p>
                  <p className="text-foreground mb-4">{pkg.description}</p>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Icon iconName="CheckCircle" size="sm" color="primary" className="mr-2" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 mt-auto">
                  <Link href={`/services/packages/${pkg.slug}`}>
                    <Button variant="primary" className="w-full">View Details</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
