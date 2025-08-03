import { Metadata } from 'next'
import BlogClient from './BlogClient'



export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Health Blog</h1>
            <p className="text-white leading-relaxed font-body">
              Stay informed with our latest health articles, medical insights, and wellness tips from our expert medical team.
            </p>
          </div>
        </div>
      </section>
      <BlogClient />
    </div>
  )
}
