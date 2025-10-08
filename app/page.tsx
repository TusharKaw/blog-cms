"use client"
import { useEffect, useMemo, useState } from "react"
import { postsApi, convertApiPostToLocal, type ApiPost } from "@/lib/api"
import { Input } from "@/components/ui/input"
import { BlogCard } from "@/components/blog-card"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import Image from "next/image"
import Link from "next/link"

const PAGE_SIZE = 6
const featuredTags = ["Business", "Technology", "Markets", "Finance", "Leadership"]

export default function HomePage() {
  const [posts, setPosts] = useState<ApiPost[]>([])
  const [query, setQuery] = useState("")
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await postsApi.getAllPosts()
        setPosts(response.data)
      } catch (err) {
        console.error('Failed to fetch posts:', err)
        setError('Failed to load posts. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [mounted])

  const filtered = useMemo(() => {
    if (!query.trim()) return posts
    const q = query.toLowerCase()
    return posts.filter((p) => p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)))
  }, [posts, query])

  const featuredPost = posts[0]
  const secondaryPosts = posts.slice(1, 3)
  const visiblePosts = filtered.slice(0, visible)
  const canLoadMore = visible < filtered.length

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            <div className="lg:w-2/3">
              <Skeleton className="h-[500px] rounded-lg mb-4" />
            </div>
            <div className="lg:w-1/3 space-y-6">
              <Skeleton className="h-8 w-48" />
              {[1, 2].map((i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700">
                <Skeleton className="h-48 w-full" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Posts</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            {/* Main Featured Post */}
            {featuredPost && (
              <div className="lg:w-2/3">
                <div className="relative h-[500px] rounded-lg overflow-hidden mb-4 shadow-lg">
                  <Image
                    src={featuredPost.cover_image?.url || "/placeholder.jpg"}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white">
                    <span className="inline-block px-4 py-2 bg-red-600 text-sm font-bold mb-3 uppercase tracking-wide">
                      {featuredPost.tags[0] || "Featured"}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{featuredPost.title}</h1>
                    <p className="text-gray-200 text-lg mb-6 line-clamp-3 max-w-2xl">{featuredPost.excerpt}</p>
                    <Link 
                      href={`/post/${featuredPost.id}`}
                      className="inline-flex items-center text-lg font-semibold text-white hover:text-red-400 transition-colors group"
                    >
                      Read More
                      <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Featured Posts */}
            <div className="lg:w-1/3 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">Latest Stories</h2>
              {secondaryPosts.map((post) => (
                <div key={post.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                  <Link href={`/post/${post.id}`} className="group">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors leading-tight mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                    <div className="flex items-center">
                      <span className="text-xs font-bold text-red-600 dark:text-red-500 uppercase tracking-wide">
                        {post.tags[0] || "Read More"}
                      </span>
                      <span className="mx-2 text-gray-300 dark:text-gray-600">•</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Categories */}
          <div className="py-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Featured Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {featuredTags.map((tag) => (
                <Link 
                  key={tag} 
                  href={`#${tag.toLowerCase()}`}
                  className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg hover:border-red-300 dark:hover:border-red-600 transition-all duration-200 group"
                >
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">{tag}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Latest news and insights</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 md:mb-0">Latest News</h2>
          <div className="w-full md:w-80">
            <Input
              placeholder="Search articles..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setVisible(PAGE_SIZE)
              }}
              className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {visiblePosts.length === 0 ? (
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 p-12 text-center">
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No articles found</EmptyTitle>
                <EmptyDescription>Try adjusting your search or filter to find what you're looking for.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePosts.map((post) => (
              <div key={post.id} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <BlogCard 
                  post={{
                    id: post.id,
                    slug: post.id,
                    title: post.title,
                    excerpt: post.excerpt,
                    thumbnailUrl: post.cover_image?.url,
                    tags: post.tags,
                    publishedAt: post.date,
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {canLoadMore && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black text-sm font-bold rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors uppercase tracking-wide"
            >
              Load More Articles
            </button>
          </div>
        )}
      </div>

    </div>
  )
}
