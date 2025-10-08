"use client"
import { useEffect, useState, useMemo } from "react"
import type React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { PostEditor } from "@/components/post-editor"
import { useToast } from "@/hooks/use-toast"
import { getAllPosts, deletePost, type Post } from "@/lib/posts"

const ADMIN_PASSWORD = "admin123"
const ADMIN_KEY = "blog_admin_authed"

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState("")
  const { toast } = useToast()

  const [posts, setPosts] = useState<Post[]>([])
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) => {
      if (p.title.toLowerCase().includes(q)) return true
      if (p.slug.toLowerCase().includes(q)) return true
      if (p.tags?.some((t) => t.toLowerCase().includes(q))) return true
      return false
    })
  }, [posts, query])

  useEffect(() => {
    setAuthed(typeof window !== "undefined" && window.localStorage.getItem(ADMIN_KEY) === "true")
  }, [])

  useEffect(() => {
    if (authed) {
      try {
        setPosts(getAllPosts())
      } catch {
        setPosts([])
      }
    }
  }, [authed])

  function refreshPosts() {
    try {
      setPosts(getAllPosts())
    } catch {
      setPosts([])
    }
  }

  function login(e: React.FormEvent) {
    e.preventDefault()
    if (pw === ADMIN_PASSWORD) {
      window.localStorage.setItem(ADMIN_KEY, "true")
      setAuthed(true)
      toast({ title: "Welcome, Admin", description: "You can now publish posts." })
      refreshPosts()
    } else {
      toast({ title: "Invalid password", description: "Please try again.", variant: "destructive" })
    }
  }

  function logout() {
    window.localStorage.removeItem(ADMIN_KEY)
    setAuthed(false)
    setEditingPost(null)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin</h1>
        {authed && (
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        )}
      </div>

      {!authed ? (
        <form onSubmit={login} className="mx-auto max-w-sm space-y-4 rounded-lg border p-4">
          <div className="space-y-2">
            <Label htmlFor="password">Enter Admin Password</Label>
            <Input
              id="password"
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <Button type="submit">Login</Button>
          <p className="text-xs text-muted-foreground">Password is hardcoded on the frontend as requested.</p>
        </form>
      ) : (
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {editingPost
                ? "Edit the selected post"
                : "Publish a new post. It will appear immediately on the homepage."}
            </p>
            <PostEditor
              initialPost={editingPost ?? undefined}
              onSaved={() => {
                setEditingPost(null)
                refreshPosts()
              }}
            />
            {editingPost && (
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setEditingPost(null)}>
                  Cancel Edit
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Manage Posts</h2>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search by title, slug, or tag..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search posts"
              />
              <span className="text-xs text-muted-foreground">
                {filtered.length} / {posts.length}
              </span>
            </div>

            {posts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No posts yet.</p>
            ) : filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">No posts match your search.</p>
            ) : (
              <div className="divide-y rounded-md border">
                {filtered.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 p-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-medium">{p.title}</span>
                        <span className="text-xs text-muted-foreground">/{p.slug}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(p.publishedAt).toLocaleString()} • {p.tags.join(", ") || "no tags"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setEditingPost(p)
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          if (confirm(`Delete "${p.title}"? This cannot be undone.`)) {
                            deletePost(p.id)
                            refreshPosts()
                            toast({ title: "Post deleted", description: p.title })
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
