import fs from "node:fs"
import path from "node:path"

import matter from "gray-matter"

const postsDirectory = path.join(process.cwd(), "content/blog")

export type PostFrontmatter = {
  title: string
  description: string
  date: string
  tags: string[]
  draft?: boolean
}

export type PostMeta = PostFrontmatter & {
  slug: string
}

export type Post = PostMeta & {
  content: string
}

function isProduction() {
  return process.env.NODE_ENV === "production"
}

function shouldIncludeDraft(draft: boolean | undefined) {
  if (!draft) {
    return true
  }
  return !isProduction()
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(postsDirectory, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) {
    return null
  }

  const raw = fs.readFileSync(filePath, "utf8")
  const { data, content } = matter(raw)
  const frontmatter = data as PostFrontmatter

  if (!shouldIncludeDraft(frontmatter.draft)) {
    return null
  }

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    date: frontmatter.date,
    tags: frontmatter.tags ?? [],
    draft: frontmatter.draft,
    content,
  }
}

export function estimateReadingMinutes(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export function getReadingMinutesForSlug(slug: string) {
  const post = getPostBySlug(slug)
  if (!post) {
    return 0
  }
  return estimateReadingMinutes(post.content)
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .map(({ slug, title, description, date, tags, draft }) => ({
      slug,
      title,
      description,
      date,
      tags,
      draft,
    }))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}