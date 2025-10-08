"use client"
import { useEffect, useMemo, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Head from "next/head"
import Link from "next/link"
import { getAllPosts, type Post } from "@/lib/posts"
import { Badge } from "@/components/ui/badge"

export default function PostPage() {
  const params = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [allPosts, setAllPosts] = useState<Post[]>([])

  useEffect(() => {
    const posts = getAllPosts()
    const found = posts.find((p) => p.slug === params.slug)
    setPost(found || null)
    setAllPosts(posts)
  }, [params.slug])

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
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      image: [post.thumbnailUrl, ...(post.extraImages || [])].filter(Boolean),
      author: { "@type": "Person", name: "Blogger Admin" },
      description: post.excerpt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": typeof window !== "undefined" ? window.location.href : "",
      },
    }
  }, [post])

  if (post === null) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p>Loading...</p>
      </div>
    )
  }

  if (!post) {
    notFound()
  }

  const pageUrl = typeof window !== "undefined" ? window.location.href : ""
  const ogImage = post.thumbnailUrl || "/blog-og-image.jpg"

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
              <time className="font-medium">{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</time>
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

          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-lg shadow-lg">
            <Image
              src={post.thumbnailUrl || "/placeholder.svg?height=360&width=640&query=blog%20header"}
              alt={post.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
              unoptimized
            />
          </div>

          <div
            className="prose prose-lg max-w-none prose-neutral dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {post.extraImages?.length ? (
            <section className="mt-12">
              <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Gallery</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {post.extraImages.map((url, i) => (
                  <div key={i} className="relative aspect-[16/10] overflow-hidden rounded-lg shadow-md">
                    <Image
                      src={url || "/placeholder.svg?height=320&width=512&query=blog%20image"}
                      alt={`Post image ${i + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* More from infoBlizz Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 border-t border-gray-200 dark:border-gray-700 pt-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">More from infoBlizz</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {relatedPosts.map((relatedPost) => (
                  <Link 
                    key={relatedPost.id} 
                    href={`/post/${relatedPost.slug}`}
                    className="group block"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={relatedPost.thumbnailUrl || "/placeholder.jpg"}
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
                            {new Date(relatedPost.publishedAt).toLocaleDateString('en-US', { 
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
