import { uniqueSlug } from "./slug"

export type Post = {
  id: string
  slug: string
  title: string
  excerpt: string
  contentHtml: string
  thumbnailUrl?: string
  tags: string[]
  extraImages?: string[]
  publishedAt: string
}

export type PostDraft = {
  title: string
  excerpt: string
  contentHtml: string
  thumbnailUrl?: string
  tags: string[]
  extraImages?: string[]
}

const LS_KEY = "blog_posts_v1"

function readLS(): Post[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(LS_KEY)
    return raw ? (JSON.parse(raw) as Post[]) : []
  } catch {
    return []
  }
}

function writeLS(posts: Post[]) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(LS_KEY, JSON.stringify(posts))
}

export function getAllPosts(): Post[] {
  return readLS().sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
}

export function createPost(draft: PostDraft): Post {
  if (!draft.title) throw new Error("Title is required")
  if (!draft.contentHtml) throw new Error("Content is required")
  const posts = readLS()
  const slug = uniqueSlug(draft.title, (s) => posts.some((p) => p.slug === s))
  const post: Post = {
    id: crypto.randomUUID(),
    slug,
    title: draft.title,
    excerpt: draft.excerpt,
    contentHtml: draft.contentHtml,
    thumbnailUrl: draft.thumbnailUrl,
    tags: draft.tags,
    extraImages: draft.extraImages || [],
    publishedAt: new Date().toISOString(),
  }
  posts.push(post)
  writeLS(posts)
  return post
}

export function seedIfEmpty() {
  if (typeof window === "undefined") return
  const existing = readLS()
  if (existing.length) return
  const now = new Date().toISOString()
  const seed: Post[] = [
    {
      id: crypto.randomUUID(),
      slug: "top-10-iphones-of-all-time",
      title: "Top 10 iPhones of All Time",
      excerpt: "A detailed list of the top iPhones ranked by design, performance, and legacy.",
      contentHtml: `<p>From the original iPhone to the latest Pro lineup, we rank the best iPhones ever made based on design, performance, battery life, and iconic status.</p><ul><li>iPhone 4</li><li>iPhone X</li><li>iPhone 11 Pro</li><li>iPhone 13 mini</li><li>iPhone 15 Pro</li></ul>`,
      thumbnailUrl: "/iphone-top-10.jpg",
      tags: ["apple", "iphone", "ranking"],
      extraImages: [],
      publishedAt: now,
    },
    {
      id: crypto.randomUUID(),
      slug: "ai-startups-to-watch",
      title: "AI Startups to Watch",
      excerpt: "A curated list of AI startups delivering real-world impact across industries.",
      contentHtml: `<p>AI is moving fast. Here are standout teams building remarkable products in health, finance, and creative tooling.</p>`,
      thumbnailUrl: "/ai-startups.jpg",
      tags: ["ai", "startups"],
      extraImages: [],
      publishedAt: now,
    },
  ]
  writeLS(seed)
}

export function getPostById(id: string): Post | null {
  const posts = getAllPosts()
  return posts.find((p) => p.id === id) ?? null
}

export function updatePost(id: string, draft: PostDraft): Post {
  const posts = readLS()
  const idx = posts.findIndex((p) => p.id === id)
  if (idx === -1) {
    throw new Error("Post not found")
  }
  const current = posts[idx]

  // If title changed, possibly update slug to keep uniqueness
  let nextSlug = current.slug
  if (draft.title && draft.title !== current.title) {
    nextSlug = uniqueSlug(draft.title, (s) => posts.some((p) => p.slug === s && p.id !== id))
  }

  const updated: Post = {
    ...current,
    slug: nextSlug,
    title: draft.title || current.title,
    excerpt: draft.excerpt ?? current.excerpt,
    contentHtml: draft.contentHtml || current.contentHtml,
    thumbnailUrl: draft.thumbnailUrl,
    tags: draft.tags || [],
    extraImages: draft.extraImages || [],
    // keep publishedAt as-is
  }

  posts[idx] = updated
  writeLS(posts)
  return updated
}

export function deletePost(id: string): void {
  const posts = readLS()
  const next = posts.filter((p) => p.id !== id)
  writeLS(next)
}
