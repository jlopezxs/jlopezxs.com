import type { ReactNode } from "react"

import { BlogOsLayout } from "@/components/blog/blog-os-layout"
import { getAllPosts } from "@/lib/blog"

export default function BlogLayout({
  children,
}: {
  children: ReactNode
}) {
  const posts = getAllPosts()

  return <BlogOsLayout posts={posts}>{children}</BlogOsLayout>
}