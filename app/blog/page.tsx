import Link from "next/link"
import type { Metadata } from "next"

import { TileWindow } from "@/components/home/tile-window"
import { TerminalCmd } from "@/components/os/terminal-cmd"
import { getAllPosts, getReadingMinutesForSlug } from "@/lib/blog"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing by ${site.name} on AI, agents, MCP, product, and sustainability.`,
}

type BlogPageProps = {
  searchParams: Promise<{ tag?: string }>
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date))
}

export default async function BlogIndexPage({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const tagFilter = params.tag
  const posts = getAllPosts().filter((post) =>
    tagFilter ? post.tags.includes(tagFilter) : true,
  )

  return (
    <TileWindow title="~/blog" focused bodyScrollable={false}>
      <header>
        <h1>
          <TerminalCmd command="ls ./posts" />
        </h1>
        <p className="mt-3 max-w-2xl font-sans text-[15px] leading-relaxed text-muted-foreground">
          Essays on AI, agents, MCP, product, sustainability, and building
          startups.
        </p>
        {tagFilter ? (
          <p className="mt-2 font-mono text-[12px] text-muted-foreground">
            filter:{" "}
            <span className="text-command">{tagFilter}</span>{" "}
            <Link href="/blog" className="cmd-link">
              clear
            </Link>
          </p>
        ) : null}
      </header>

      <div className="mt-6 border border-border font-mono text-[13px]">
        <div className="grid grid-cols-[5.5rem_1fr_auto] gap-2 border-b border-border bg-muted/40 px-3 py-1.5 text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
          <span>date</span>
          <span>name</span>
          <span className="text-right">read</span>
        </div>
        <ul role="list">
          {posts.map((post) => {
            const minutes = getReadingMinutesForSlug(post.slug)
            return (
              <li
                key={post.slug}
                className="grid grid-cols-[5.5rem_1fr_auto] gap-2 border-b border-border px-3 py-2.5 transition-colors last:border-b-0 hover:bg-muted"
              >
                <time
                  dateTime={post.date}
                  className="text-muted-foreground tabular-nums"
                >
                  {formatPostDate(post.date)}
                </time>
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="cmd-link decoration-border"
                  >
                    {post.slug}.mdx
                  </Link>
                  <p className="mt-0.5 font-sans text-[12px] leading-snug text-muted-foreground">
                    {post.title}
                    {post.draft ? " · draft" : null}
                  </p>
                  {post.tags.length > 0 ? (
                    <p className="mt-1 text-[11px]">
                      {post.tags.map((tag) => (
                        <Link
                          key={tag}
                          href={`/blog?tag=${encodeURIComponent(tag)}`}
                          className="cmd-link mr-2 decoration-border"
                        >
                          #{tag}
                        </Link>
                      ))}
                    </p>
                  ) : null}
                </div>
                <span className="text-right text-muted-foreground tabular-nums">
                  {minutes}m
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {posts.length === 0 ? (
        <p className="mt-6 text-muted-foreground">No posts yet.</p>
      ) : null}
    </TileWindow>
  )
}