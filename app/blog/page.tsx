import Link from "next/link"
import type { Metadata } from "next"

import { ShaderBackdrop } from "@/components/shader/shader-backdrop"
import { getAllPosts } from "@/lib/blog"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing by ${site.name} on AI, agents, MCP, product, and sustainability.`,
}

type BlogPageProps = {
  searchParams: Promise<{ tag?: string }>
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export default async function BlogIndexPage({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const tagFilter = params.tag
  const posts = getAllPosts().filter((post) =>
    tagFilter ? post.tags.includes(tagFilter) : true,
  )

  return (
    <div className="relative">
      <ShaderBackdrop className="opacity-80" />
      <div className="relative mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-20">
        <header className="border-b border-border/60 pb-10">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Writing
          </p>
          <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            Blog
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-muted-foreground">
            Essays on AI, agents, MCP, product, sustainability, and building
            startups.
          </p>
        </header>

        <ul className="mt-14 space-y-10">
          {posts.map((post) => (
            <li key={post.slug}>
              <article
                className={cn(
                  "group rounded-none border border-transparent p-5 transition-colors",
                  "hover:border-border/80 hover:bg-background/40 hover:backdrop-blur-md",
                  "dark:hover:bg-background/20",
                )}
              >
                <p className="text-sm text-muted-foreground">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  {post.draft ? (
                    <span className="ml-3 text-xs tracking-wide uppercase">
                      Draft
                    </span>
                  ) : null}
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors group-hover:text-foreground"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-pretty text-base leading-8 text-muted-foreground">
                  {post.description}
                </p>
                {post.tags.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <Link
                          href={`/blog?tag=${encodeURIComponent(tag)}`}
                          className="text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground"
                        >
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
        </ul>

        {posts.length === 0 ? (
          <p className="mt-14 text-muted-foreground">No posts yet.</p>
        ) : null}
      </div>
    </div>
  )
}