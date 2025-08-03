import { notFound } from 'next/navigation'
import { getPackageBySlug } from '@/data/packages'
import { tests } from '@/data/tests'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import Link from 'next/link'

export default async function PackageDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const pkg = getPackageBySlug(slug)

  if (!pkg) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{pkg.title}</h1>
            <p className="text-white leading-relaxed font-roboto">{pkg.marathiTitle}</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-primary mb-4">Package Details</h2>
                <p className="text-foreground mb-6">{pkg.description}</p>

                <h3 className="text-xl font-bold text-primary mb-4">Tests Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {tests
                    .filter((test) => pkg.testsIncluded.includes(test.id))
                    .map((test) => (
                      <div key={test.id} className="flex items-center">
                        <Icon iconName="Check" size="sm" color="primary" className="mr-2" />
                        <span>{test.name}</span>
                      </div>
                    ))}
                </div>

                <h3 className="text-xl font-bold text-primary mb-4">Recommended For</h3>
                <ul className="list-disc list-inside mb-6">
                  {pkg.recommendedFor.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                {pkg.preparationRequired && (
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">Preparation Required</h3>
                    <p>{pkg.preparationRequired}</p>
                  </div>
                )}
              </Card>
            </div>

            <div>
              <Card className="p-6 sticky top-24">
                <p className="text-sm text-muted-foreground mb-6">Contact us to know more about this package.</p>
                <Link href="/contact">
                  <Button variant="primary" className="w-full">Book Now</Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
