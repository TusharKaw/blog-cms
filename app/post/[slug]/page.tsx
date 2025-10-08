"use client"
import { useEffect, useMemo, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Head from "next/head"
import { getAllPosts, type Post } from "@/lib/posts"
import { Badge } from "@/components/ui/badge"

export default function PostPage() {
  const params = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)

  useEffect(() => {
    const found = getAllPosts().find((p) => p.slug === params.slug)
    setPost(found || null)
  }, [params.slug])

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
        <title>{post.title} – Blogger</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${post.title} – Blogger`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={pageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} – Blogger`} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={ogImage} />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </Head>
      <article className="mx-auto max-w-3xl px-4 py-8">
        <header className="mb-6 space-y-3">
          <h1 className="text-balance text-3xl font-bold md:text-4xl">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <time>{new Date(post.publishedAt).toLocaleDateString()}</time>
            <span aria-hidden>•</span>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </header>

        <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-md border">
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
          className="prose max-w-none prose-neutral dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {post.extraImages?.length ? (
          <section className="mt-8">
            <h2 className="mb-3 text-xl font-semibold">Gallery</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {post.extraImages.map((url, i) => (
                <div key={i} className="relative aspect-[16/10] overflow-hidden rounded-md border">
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
      </article>
    </>
  )
}
