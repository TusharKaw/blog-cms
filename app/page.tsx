"use client"
import { useEffect, useMemo, useState } from "react"
import { getAllPosts, seedIfEmpty, type Post } from "@/lib/posts"
import { Input } from "@/components/ui/input"
import { BlogCard } from "@/components/blog-card"
import { Empty } from "@/components/ui/empty"
import Image from "next/image"
import Link from "next/link"

const PAGE_SIZE = 6
const featuredTags = ["Business", "Technology", "Markets", "Finance", "Leadership"]

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [query, setQuery] = useState("")
  const [visible, setVisible] = useState(PAGE_SIZE)

  useEffect(() => {
    seedIfEmpty()
    setPosts(getAllPosts())
  }, [])

  const filtered = useMemo(() => {
    if (!query.trim()) return posts
    const q = query.toLowerCase()
    return posts.filter((p) => p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)))
  }, [posts, query])

  const featuredPost = posts[0]
  const secondaryPosts = posts.slice(1, 3)
  const visiblePosts = filtered.slice(0, visible)
  const canLoadMore = visible < filtered.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            {/* Main Featured Post */}
            {featuredPost && (
              <div className="lg:w-2/3">
                <div className="relative h-96 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={featuredPost.thumbnailUrl || "/placeholder.jpg"}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <span className="inline-block px-3 py-1 bg-red-600 text-xs font-semibold mb-2">
                      {featuredPost.tags[0] || "Featured"}
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{featuredPost.title}</h1>
                    <p className="text-gray-200 line-clamp-2">{featuredPost.excerpt}</p>
                    <Link 
                      href={`/post/${featuredPost.slug}`}
                      className="mt-4 inline-flex items-center text-sm font-medium text-white hover:text-red-400 transition-colors"
                    >
                      Read More
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Featured Posts */}
            <div className="lg:w-1/3 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Latest Stories</h2>
              {secondaryPosts.map((post) => (
                <div key={post.slug} className="border-b pb-4">
                  <Link href={`/post/${post.slug}`} className="group">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center mt-2">
                      <span className="text-xs font-medium text-red-600">
                        {post.tags[0] || "Read More"}
                      </span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-xs text-gray-500">
                        {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Categories */}
          <div className="py-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Featured Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {featuredTags.map((tag) => (
                <Link 
                  key={tag} 
                  href={`#${tag.toLowerCase()}`}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{tag}</h3>
                  <p className="text-sm text-gray-500 mt-1">Latest news and insights</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Latest News</h2>
          <div className="w-full md:w-64">
            <Input
              placeholder="Search articles..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setVisible(PAGE_SIZE)
              }}
              className="bg-white"
            />
          </div>
        </div>

        {visiblePosts.length === 0 ? (
          <Empty
            className="border rounded-lg bg-white p-8 text-center"
            title="No articles found"
            description="Try adjusting your search or filter to find what you're looking for."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <BlogCard 
                  post={{
                    id: post.id,
                    slug: post.slug,
                    title: post.title,
                    excerpt: post.excerpt,
                    thumbnailUrl: post.thumbnailUrl,
                    tags: post.tags,
                    publishedAt: post.publishedAt,
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {canLoadMore && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="px-6 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
            >
              Load More Articles
            </button>
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gray-100 border-t border-gray-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Stay Updated</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest news and insights delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white"
            />
            <button className="px-6 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
