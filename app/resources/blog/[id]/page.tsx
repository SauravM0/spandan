import { notFound } from 'next/navigation'
import { blogPosts } from '@/data/blog';
import { teamMembers } from '@/data/team'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, User, Tag } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = blogPosts.find((p) => p.id.toString() === id)

  if (!post) {
    notFound()
  }

  const author = teamMembers.find((m) => m.name === post.author)

  return (
    <div className="min-h-screen bg-background">
      {/* Post Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-accent/20 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {post.category}
              </span>
              <div className="flex items-center text-white text-sm">
                <Icon iconName="Clock" size="xs" className="mr-1" />
                {post.readTime}
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-white text-sm">
                <Icon iconName="User" size="xs" className="mr-1" />
                {post.author}
              </div>
              <div className="flex items-center text-white text-sm">
                <Icon iconName="Calendar" size="xs" className="mr-1" />
                {post.date}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <article className="prose lg:prose-xl max-w-none text-foreground">
              <p className="lead">{post.excerpt}</p>
              <p>{post.content}</p>
              {/* Add more content here if available */}
            </article>

            <div className="mt-12">
              <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span key={index} className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {author && (
              <Card className="mt-12 p-6 flex items-center space-x-6">
                <Image
                  src={author.image}
                  alt={author.name}
                  width={80}
                  height={80}
                  className="rounded-full"
                />
                <div>
                  <h4 className="text-lg font-bold text-foreground">{author.name}</h4>
                  <p className="text-primary font-semibold">{author.role}</p>
                  <p className="text-sm text-foreground mt-2">{author.bio.substring(0, 150)}...</p>
                </div>
              </Card>
            )}

            <div className="mt-12 text-center">
              <Link href="/resources/blog">
                <Button variant="outline">Back to Blog</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
