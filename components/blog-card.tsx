"use client"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export type BlogCardPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  thumbnailUrl?: string
  tags: string[]
  publishedAt: string
}

export function BlogCard({ post }: { post: BlogCardPost }) {
  return (
    <article className="group overflow-hidden rounded-lg border bg-card transition hover:shadow-md">
      <Link href={`/post/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={post.thumbnailUrl || "/placeholder.svg?height=360&width=640&query=blog%20thumbnail"}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-2 text-lg font-semibold">{post.title}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
          <time className="block text-xs text-muted-foreground">{new Date(post.publishedAt).toLocaleDateString()}</time>
        </div>
      </Link>
    </article>
  )
}
