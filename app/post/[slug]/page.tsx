"use client"
import { useEffect, useMemo, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Head from "next/head"
import Link from "next/link"
import { postsApi, convertApiPostToLocal, type ApiPost } from "@/lib/api"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

export default function PostPage() {
  const params = useParams<{ slug: string }>()
  const [post, setPost] = useState<ApiPost | null>(null)
  const [allPosts, setAllPosts] = useState<ApiPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const fetchPost = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await postsApi.getAllPosts()
        const foundPost = response.data.find((p) => p.id === params.slug)
        setPost(foundPost || null)
        setAllPosts(response.data)
      } catch (err) {
        console.error('Failed to fetch post:', err)
        setError('Failed to load post. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [mounted, params.slug])

  // Get related posts (excluding current post)
  const relatedPosts = useMemo(() => {
    if (!post || !allPosts.length) return []
    return allPosts
      .filter(p => p.id !== post.id)
      .slice(0, 4) // Show 4 related posts
  }, [post, allPosts])

  const jsonLd = useMemo(() => {
    if (!post) return null
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.date,
      dateModified: post.date,
      image: [post.cover_image?.url].filter(Boolean),
      author: { "@type": "Person", name: post.author.name },
      description: post.excerpt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": typeof window !== "undefined" ? window.location.href : "",
      },
    }
  }, [post])

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <article className="mx-auto max-w-4xl px-4 py-8">
          <header className="mb-8 space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-20" />
            </div>
          </header>
          <Skeleton className="h-64 w-full rounded-lg mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </article>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Post</h2>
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

  if (!post) {
    notFound()
  }

  const pageUrl = typeof window !== "undefined" ? window.location.href : ""
  const ogImage = post.cover_image?.url || "/blog-og-image.jpg"

  return (
    <>
      <Head>
        <title>{post.title} – infoBlizz</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${post.title} – infoBlizz`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={pageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} – infoBlizz`} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={ogImage} />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </Head>
      
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <article className="mx-auto max-w-4xl px-4 py-8">
          <header className="mb-8 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <time className="font-medium">{new Date(post.date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</time>
              <span aria-hidden>•</span>
              <span className="font-medium">By {post.author.name}</span>
              <span aria-hidden>•</span>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <Badge key={t} variant="secondary" className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </header>

          {post.cover_image && (
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-lg shadow-lg">
              <Image
                src={post.cover_image.url}
                alt={post.cover_image.alt || post.title}
                fill
                className="object-cover"
                sizes="100vw"
                priority
                unoptimized
              />
            </div>
          )}

          <div
            className="prose prose-lg max-w-none prose-neutral dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300"
            dangerouslySetInnerHTML={{ __html: convertApiPostToLocal(post).contentHtml }}
          />


          {/* More from infoBlizz Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 border-t border-gray-200 dark:border-gray-700 pt-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">More from infoBlizz</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {relatedPosts.map((relatedPost) => (
                  <Link 
                    key={relatedPost.id} 
                    href={`/post/${relatedPost.id}`}
                    className="group block"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={relatedPost.cover_image?.url || "/placeholder.jpg"}
                          alt={relatedPost.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          {relatedPost.tags.slice(0, 1).map((tag) => (
                            <span 
                              key={tag}
                              className="text-xs font-bold text-red-600 dark:text-red-500 uppercase tracking-wide"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors leading-tight mb-2 line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
                          {relatedPost.excerpt}
                        </p>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <span>
                            {new Date(relatedPost.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </>
  )
}
