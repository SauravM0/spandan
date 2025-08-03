'use client'

import { useState } from 'react'
import { tests, testCategories, searchTests, getTestsByCategory } from '@/data/tests'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/forms/Input'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

export default function TestsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  const filteredTests = () => {
    let filtered = tests

    if (selectedCategory !== 'All') {
      filtered = getTestsByCategory(selectedCategory)
    }

    if (searchQuery) {
      filtered = searchTests(searchQuery)
    }

    return filtered
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Lab Tests</h1>
            <p className="text-white leading-relaxed font-roboto">
              Browse our comprehensive list of over 110 lab tests.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="relative flex-1">
              <Icon iconName="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size="md" />
              <Input
                type="text"
                placeholder="Search for a test..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-3 rounded-full border border-border bg-background text-foreground focus-ring"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', ...testCategories].map((category) => (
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTests().map((test) => (
              <Card key={test.id} className="p-6">
                <h2 className="text-xl font-bold text-primary mb-2">{test.name}</h2>
                <p className="text-sm text-muted-foreground mb-4">{test.marathiLabel}</p>
                <p className="text-foreground mb-4">{test.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
