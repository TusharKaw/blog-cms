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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          {authed && (
            <Button variant="secondary" onClick={logout}>
              Logout
            </Button>
          )}
        </div>

        {!authed ? (
          <div className="max-w-md mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Admin Login</h2>
              <form onSubmit={login} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Enter Admin Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                    placeholder="••••••••"
                    className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <Button type="submit" className="w-full">Login</Button>
                <p className="text-xs text-gray-500 dark:text-gray-400">Password is hardcoded on the frontend as requested.</p>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="space-y-2 mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Content Management</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {editingPost
                    ? "Edit the selected post"
                    : "Publish a new post. It will appear immediately on the homepage."}
                </p>
              </div>
              <PostEditor
                initialPost={editingPost ?? undefined}
                onSaved={() => {
                  setEditingPost(null)
                  refreshPosts()
                }}
              />
              {editingPost && (
                <div className="flex gap-2 mt-4">
                  <Button variant="secondary" onClick={() => setEditingPost(null)}>
                    Cancel Edit
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Manage Posts</h2>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Search by title, slug, or tag..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search posts"
                    className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {filtered.length} / {posts.length}
                  </span>
                </div>

                {posts.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">No posts yet.</p>
                ) : filtered.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">No posts match your search.</p>
                ) : (
                  <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-md border border-gray-200 dark:border-gray-700">
                    {filtered.map((p) => (
                      <div key={p.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate font-medium text-gray-900 dark:text-white">{p.title}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">/{p.slug}</span>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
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
          </div>
        )}
      </div>
    </div>
  )
}
