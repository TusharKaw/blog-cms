export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export function uniqueSlug(base: string, exists: (s: string) => boolean) {
  const baseSlug = slugify(base) || "post"
  if (!exists(baseSlug)) return baseSlug
  let i = 2
  while (exists(`${baseSlug}-${i}`)) i++
  return `${baseSlug}-${i}`
}
