import { Metadata } from 'next'
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Health Resources',
  description: 'Access our health blog, image gallery, and educational resources at Spandan Super Speciality Clinic.',
}

export default function ResourcesPage() {
  const resources = [
    {
      iconName: 'BookOpen',
      title: 'Health Blog',
      description: 'Read our latest articles on health tips, medical insights, and wellness advice',
      href: '/resources/blog',
      features: ['Health Tips', 'Medical Updates', 'Wellness Guides', 'Disease Prevention'],
      count: '25+ Articles',
      color: 'bg-clinic-primary'
    },
    {
      iconName: 'Camera',
      title: 'Gallery',
      description: 'View our modern clinic facilities, equipment, and team photos',
      href: '/resources/gallery',
      features: ['Clinic Photos', 'Equipment Gallery', 'Team Pictures', 'Facility Tour'],
      count: '50+ Images',
      color: 'bg-clinic-secondary'
    }
  ]

  const healthTopics = [
    {
      iconName: 'Heart',
      title: 'Heart Health',
      description: 'Learn about cardiovascular wellness and prevention',
      articles: ['Managing Blood Pressure', 'Heart-Healthy Diet', 'Exercise for Heart Health']
    },
    {
      iconName: 'Brain',
      title: 'Mental Wellness',
      description: 'Mental health tips and stress management strategies',
      articles: ['Stress Management', 'Sleep Hygiene', 'Work-Life Balance']
    },
    {
      iconName: 'Activity',
      title: 'Preventive Care',
      description: 'Prevention strategies and regular health maintenance',
      articles: ['Regular Health Checkups', 'Vaccination Guidelines', 'Healthy Lifestyle']
    }
  ]

  const recentArticles = [
    {
      title: 'Understanding Diabetes: Prevention and Management',
      excerpt: 'Learn about diabetes prevention, early signs, and effective management strategies for better health.',
      date: 'July 15, 2025',
      readTime: '5 min read',
      category: 'Health Education'
    },
    {
      title: '10 Essential Lab Tests Everyone Should Get',
      excerpt: 'Discover the most important lab tests for maintaining optimal health and early disease detection.',
      date: 'July 12, 2025',
      readTime: '7 min read',
      category: 'Lab Testing'
    },
    {
      title: 'Heart Health: Simple Steps for a Stronger Heart',
      excerpt: 'Practical tips for maintaining cardiovascular health through diet, exercise, and lifestyle changes.',
      date: 'July 8, 2025',
      readTime: '6 min read',
      category: 'Cardiology'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-clinic-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Health Resources
            </h1>
            <p className="text-white leading-relaxed font-body">
              Access our comprehensive collection of health articles, clinic gallery, and educational resources to support your wellness journey.
            </p>
          </div>
        </div>
      </section>

      {/* Main Resources */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Resource Centers
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Explore our health blog and clinic gallery for valuable health information and facility insights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} hover className="overflow-hidden">
                <div className={`${index === 0 ? 'bg-accent' : 'bg-secondary'} text-white p-8`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-white/20 p-3 rounded-full">
                      <Icon iconName={resource.iconName} size="xl" color="white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-inter font-bold">{resource.title}</h4>
                      <p className="text-white text-sm font-roboto">{resource.count}</p>
                    </div>
                  </div>
                  <p className="text-white mb-6 text-sm font-roboto">{resource.description}</p>
                </div>

                <div className="p-8">
                  <h4 className="font-semibold text-primary mb-4">What you&apos;ll find:</h4>
                  <ul className="space-y-2 mb-8 list-dot-accent">
                    {resource.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-foreground font-roboto">
                        <span className="text-accent mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href={resource.href}>
                    <Button variant="tertiary" className="w-full">
                      Explore {resource.title}
                      <span className="ml-2">→</span>
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Health Topics */}
      <section className="py-16 bg-neutral">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Popular Health Topics
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Explore our most popular health topics and educational content
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {healthTopics.map((topic, index) => (
              <Card key={index} hover className="bg-white">
                <div className="bg-clinic-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon iconName={topic.iconName} size="xl" color="primary" />
                </div>
                <h3 className="text-xl font-semibold text-clinic-dark mb-3">
                  {topic.title}
                </h3>
                <p className="text-foreground mb-4 text-sm font-body">
                  {topic.description}
                </p>
                <div className="space-y-2">
                  <h4 className="font-medium text-clinic-dark text-sm">Related Articles:</h4>
                  <ul className="space-y-1 list-dot-accent">
                    {topic.articles.map((article, idx) => (
                      <li key={idx} className="text-sm text-foreground font-body">
                        {article}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Articles Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Recent Health Articles
            </h2>
            <p className="text-foreground max-w-2xl mx-auto font-body">
              Stay updated with our latest health insights and medical information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {recentArticles.map((article, index) => (
              <Card key={index} hover className="overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-48 flex items-center justify-center">
                  <Icon iconName="FileText" size="2xl" color="primary" />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-semibold">
                      {article.category}
                    </span>
                    <span className="text-muted-foreground text-xs font-roboto">{article.readTime}</span>
                  </div>
                  <h4 className="text-lg font-inter font-bold text-primary mb-3">
                    {article.title}
                  </h4>
                  <p className="text-foreground text-sm mb-4 leading-relaxed font-roboto">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-xs font-roboto">{article.date}</span>
                    <Link
                      href="/resources/blog"
                      className="text-accent hover:text-primary text-sm font-medium transition-colors duration-200"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/resources/blog">
              <Button size="lg">
                View All Articles
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-clinic-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Stay Informed About Your Health
          </h2>
          <p className="text-white mb-8 max-w-2xl mx-auto font-body">
            Subscribe to our newsletter for the latest health tips, medical updates, and wellness advice delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-4px text-clinic-dark focus-ring"
            />
            <Button variant="secondary" className="font-semibold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
