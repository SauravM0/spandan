import { Metadata } from 'next'
import Link from 'next/link'
import { packages } from '@/data/packages'
import { blogPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'A complete sitemap of the Spandan Super Speciality Clinic website.',
}

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Sitemap</h1>
            <p className="text-white leading-relaxed font-roboto">
              An overview of all the pages on our website.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Main Pages</h2>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li><Link href="/services" className="hover:underline">Services</Link></li>
                <li><Link href="/team" className="hover:underline">Our Team</Link></li>
                <li><Link href="/resources" className="hover:underline">Resources</Link></li>
                <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Health Packages</h2>
              <ul className="space-y-2">
                {packages.map((pkg) => (
                  <li key={pkg.slug}>
                    <Link href={`/services/packages/${pkg.slug}`} className="hover:underline">
                      {pkg.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Blog Posts</h2>
              <ul className="space-y-2">
                {blogPosts.map((post) => (
                  <li key={post.id}>
                    <Link href={`/resources/blog/${post.id}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
