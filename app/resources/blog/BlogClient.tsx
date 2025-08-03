'use client'

import { useState } from 'react'
import { blogPosts, categories } from '@/data/blog';
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Input } from '@/components/forms/Input'
import Link from 'next/link'

export default function BlogClient() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  const filteredPosts = () => {
    let filtered = blogPosts

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((post) => post.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    return filtered
  }

  const featuredPosts = filteredPosts().filter((post) => post.featured)
  const recentPosts = filteredPosts().filter((post) => !post.featured)

  return (
    <>
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Icon iconName="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size="md" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-3 rounded-full border border-border bg-background text-foreground focus-ring"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  onClick={() => handleCategoryChange(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {featuredPosts.length > 0 && (
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Featured Articles</h2>
              <p className="text-foreground max-w-2xl mx-auto font-body">
                Our most popular and important health articles
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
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
      )}

      {recentPosts.length > 0 && (
        <section className="py-16 lg:py-24 bg-neutral">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Recent Articles</h2>
              <p className="text-foreground max-w-2xl mx-auto font-body">
                Stay updated with our latest health insights
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <Card key={post.id} hover className="overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                      <div className="flex items-center text-foreground text-xs">
                        <Icon iconName="Clock" size="xs" className="mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{post.title}</h3>
                    <p className="text-foreground text-sm mb-4 leading-relaxed font-body">
                      {post.excerpt}
                    </p>
                    <Link href={`/resources/blog/${post.id}`}>
                      <Button variant="outline" size="sm" className="w-full">Read More</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
