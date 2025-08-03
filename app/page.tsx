import { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import ServicesPreview from '@/components/ServicesPreview'
import Testimonials from '@/components/Testimonials'
import QuickActions from '@/components/QuickActions'
import DynamicGreeting from '@/components/DynamicGreeting'
import TrustSignals from '@/components/TrustSignals'
import StructuredData from '@/components/StructuredData'
import FeaturedPackages from '@/components/FeaturedPackages'
import { Button } from '@/components/ui/Button';
import { RippleButton } from '@/components/ui/RippleButton';
import { blogPosts } from '@/data/blog'
import { packages } from '@/data/packages'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to Spandan Super Speciality Clinic - Your trusted partner in healthcare with comprehensive diagnostic services, expert medical consultation, and modern facilities.',
}

export default function HomePage() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <StructuredData type="MedicalOrganization" />
      <StructuredData type="FAQPage" />
      
      <div className="min-h-screen">
        <Hero />
      
        <section className="py-16 lg:py-24">
          <QuickActions />
        </section>
      
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <DynamicGreeting />
            <ServicesPreview />
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <FeaturedPackages packages={packages} />
          </div>
        </section>
      
        <TrustSignals />

        <section className="py-16 lg:py-24 bg-neutral">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Latest Articles</h2>
              <p className="text-foreground max-w-2xl mx-auto font-body">
                Stay updated with our latest health insights and medical information
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <Card key={post.id} hover className="overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                      <div className="flex items-center text-foreground text-xs">
                        <Icon iconName="Clock" size="xs" className="mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{post.title}</h3>
                    <p className="text-foreground text-sm mb-4 leading-relaxed font-body">
                      {post.excerpt}
                    </p>
                    <Link href={`/resources/blog/${post.id}`}>
                      <Button variant="primary" size="sm" className="w-full">Read Full Article</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      
        <section className="bg-primary text-white py-16 text-center">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="mt-4 text-lg mb-6">
              Book your appointment or call us at{' '}
              <a href="tel:+919876543210" className="underline hover:no-underline">
                +91-98765-43210
              </a>
            </p>
            <Link href="/contact">
              <RippleButton className="bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl">
                Book Appointment
              </RippleButton>
            </Link>
          </div>
        </section>
      
        <section className="py-16 lg:py-24 bg-background">
          <Testimonials />
        </section>
      </div>
    </>
  )
}
