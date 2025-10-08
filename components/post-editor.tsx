"use client"
import { useState, useMemo, useEffect } from "react"
import type React from "react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { createPost, updatePost, type PostDraft, type Post } from "@/lib/posts"
import { cn } from "@/lib/utils"

export function PostEditor({ onSaved, initialPost }: { onSaved?: () => void; initialPost?: Post }) {
  const { toast } = useToast()
  const [title, setTitle] = useState(initialPost?.title ?? "")
  const [thumbnailUrl, setThumbnailUrl] = useState(initialPost?.thumbnailUrl ?? "")
  const [contentHtml, setContentHtml] = useState(initialPost?.contentHtml ?? "")
  const [tags, setTags] = useState((initialPost?.tags ?? []).join(", "))
  const [extraImages, setExtraImages] = useState<string[]>(initialPost?.extraImages ?? [])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (initialPost) {
      setTitle(initialPost.title ?? "")
      setThumbnailUrl(initialPost.thumbnailUrl ?? "")
      setContentHtml(initialPost.contentHtml ?? "")
      setTags((initialPost.tags ?? []).join(", "))
      setExtraImages(initialPost.extraImages ?? [])
    } else {
      setTitle("")
      setThumbnailUrl("")
      setContentHtml("")
      setTags("")
      setExtraImages([])
    }
  }, [initialPost])

  const excerpt = useMemo(() => {
    const text = contentHtml.replace(/<[^>]*>/g, "")
    return text.slice(0, 160).trim()
  }, [contentHtml])

  function updateExtraImage(idx: number, value: string) {
    setExtraImages((prev) => prev.map((v, i) => (i === idx ? value : v)))
  }
  function addExtraImage() {
    setExtraImages((prev) => [...prev, ""])
  }
  function removeExtraImage(idx: number) {
    setExtraImages((prev) => prev.filter((_, i) => i !== idx))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const draft: PostDraft = {
        title: title.trim(),
        thumbnailUrl: thumbnailUrl.trim() || undefined,
        contentHtml: contentHtml.trim(),
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        extraImages: extraImages.map((u) => u.trim()).filter(Boolean),
        excerpt,
      }

      if (initialPost) {
        const post = updatePost(initialPost.id, draft)
        toast({ title: "Post updated", description: post.title })
      } else {
        const post = createPost(draft)
        toast({ title: "Post published", description: post.title })
        // reset fields in create mode
        setTitle("")
        setThumbnailUrl("")
        setContentHtml("")
        setTags("")
        setExtraImages([])
      }

      onSaved?.()
    } catch (err: any) {
      toast({ title: "Error", description: err?.message || "Failed to save post", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  // helpers for reading files as data URLs and handling drops/selects
  async function readFileAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const MAX_BYTES = 1.5 * 1024 * 1024 // ~1.5MB per image to avoid localStorage overflow

  async function handleThumbFiles(files: FileList | File[]) {
    const arr = Array.from(files)
    if (!arr.length) return
    const file = arr[0]
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please upload an image.", variant: "destructive" })
      return
    }
    if (file.size > MAX_BYTES) {
      toast({ title: "Image too large", description: "Please keep images under ~1.5MB.", variant: "destructive" })
      return
    }
    const dataUrl = await readFileAsDataUrl(file)
    setThumbnailUrl(dataUrl)
  }

  async function handleExtraFiles(files: FileList | File[]) {
    const arr = Array.from(files)
    if (!arr.length) return
    const results: string[] = []
    for (const f of arr) {
      if (!f.type.startsWith("image/")) continue
      if (f.size > MAX_BYTES) {
        toast({ title: "Image too large", description: `${f.name} is over ~1.5MB. Skipping.`, variant: "destructive" })
        continue
      }
      const dataUrl = await readFileAsDataUrl(f)
      results.push(dataUrl)
    }
    if (!results.length) return
    setExtraImages((prev) => [...prev, ...results])
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="thumb">Thumbnail Image</Label>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={async (e) => {
              e.preventDefault()
              await handleThumbFiles(e.dataTransfer.files)
            }}
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed p-4 text-center hover:bg-muted/50"
            onClick={() => document.getElementById("thumb-input")?.click()}
            role="button"
            aria-label="Upload thumbnail image"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                document.getElementById("thumb-input")?.click()
              }
            }}
          >
            <p className="text-sm">Drag & drop thumbnail here, or click to select</p>
            <input
              id="thumb-input"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={async (e) => {
                if (e.target.files) await handleThumbFiles(e.target.files)
              }}
            />
          </div>
          {thumbnailUrl ? (
            <div className="mt-2">
              <img
                src={thumbnailUrl || "/placeholder.svg"}
                alt="Thumbnail preview"
                className="aspect-[16/9] w-full rounded-md border object-cover"
              />
              <div className="mt-2 flex gap-2">
                <Button type="button" variant="secondary" onClick={() => setThumbnailUrl("")}>
                  Remove thumbnail
                </Button>
              </div>
            </div>
          ) : null}
          <p className="text-xs text-muted-foreground">Images are stored locally in your browser (no uploads).</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Blog Post Content (HTML)</Label>
        <Textarea
          id="content"
          className="min-h-[220px]"
          value={contentHtml}
          onChange={(e) => setContentHtml(e.target.value)}
          placeholder="<p>Write your content here. You can use basic HTML like <strong>bold</strong>, <em>italic</em>, and <ul><li>lists</li></ul>.</p>"
        />
        <p className="text-xs text-muted-foreground">
          Tip: Use basic HTML. Content is rendered as HTML on the post page.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="tech, apple, mobile" />
      </div>

      <div className="space-y-2">
        <Label>Extra Images (optional)</Label>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={async (e) => {
            e.preventDefault()
            await handleExtraFiles(e.dataTransfer.files)
          }}
          className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed p-4 text-center hover:bg-muted/50"
          onClick={() => document.getElementById("extra-input")?.click()}
          role="button"
          aria-label="Upload extra images"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              document.getElementById("extra-input")?.click()
            }
          }}
        >
          <p className="text-sm">Drag & drop images here, or click to select</p>
          <input
            id="extra-input"
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={async (e) => {
              if (e.target.files) await handleExtraFiles(e.target.files)
            }}
          />
        </div>

        {extraImages.length ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {extraImages.map((url, i) =>
              url ? (
                <div key={i} className="rounded-md border p-2">
                  <img
                    src={url || "/placeholder.svg"}
                    alt={`Extra image ${i + 1}`}
                    className="aspect-[16/10] w-full rounded object-cover"
                  />
                  <div className="mt-2 flex justify-between">
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeExtraImage(i)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ) : null,
            )}
          </div>
        ) : null}

        <p className="text-xs text-muted-foreground">
          Tip: Keep each image under ~1.5MB to avoid exhausting local storage.
        </p>
      </div>

      <div className="rounded-md border p-3">
        <div className="mb-2 text-sm font-medium">Excerpt Preview</div>
        <p className={cn("text-sm text-muted-foreground")}>{excerpt || "Start writing to see excerpt..."}</p>
      </div>

      <Button type="submit" disabled={saving}>
        {saving ? (initialPost ? "Updating..." : "Publishing...") : initialPost ? "Update Post" : "Publish Post"}
      </Button>
    </form>
  )
}
