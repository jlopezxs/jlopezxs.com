import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"

import { TileWindow } from "@/components/home/tile-window"
import { mdxComponents } from "@/components/mdx/mdx-components"
import { getAllPosts, getPostBySlug, getReadingMinutesForSlug } from "@/lib/blog"
import { site } from "@/lib/site"

type PostPageProps = {
  params: Promise<{ slug: string }>
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `${site.url}/blog/${post.slug}`,
    },
  }
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const related = getAllPosts().filter((item) => item.slug !== post.slug)
  const minutes = getReadingMinutesForSlug(slug)

  return (
    <TileWindow
      title={`~/blog/${post.slug}.mdx`}
      focused
      bodyScrollable={false}
    >
      <p className="font-mono text-[12px]">
        <Link href="/blog" className="cmd-link decoration-border">
          ../blog
        </Link>
      </p>

      <header className="mt-4 border-b border-border pb-4">
        <p className="section-label">{`// article`}</p>
        <h1 className="mt-3 font-sans text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          {post.title}
        </h1>
        <dl className="mt-3 grid gap-1 font-mono text-[12px] text-muted-foreground sm:grid-cols-2">
          <div>
            <dt className="inline">date: </dt>
            <dd className="inline text-foreground">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </dd>
          </div>
          <div>
            <dt className="inline">read: </dt>
            <dd className="inline text-foreground">{minutes} min</dd>
          </div>
        </dl>
        {post.draft ? (
          <p className="mt-2 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            Example / draft — not published for production readers
          </p>
        ) : null}
        <p className="mt-3 font-sans text-[15px] leading-relaxed text-muted-foreground">
          {post.description}
        </p>
      </header>

      <div className="blog-prose mt-8">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>

      {related.length > 0 ? (
        <footer className="mt-12 border-t border-border pt-6">
          <h2 className="section-label">{`// more writing`}</h2>
          <ul className="mt-3 space-y-2 font-mono text-[13px]">
            {related.slice(0, 3).map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="cmd-link decoration-border"
                >
                  {item.slug}.mdx
                </Link>
                <span className="text-muted-foreground"> — {item.title}</span>
              </li>
            ))}
          </ul>
        </footer>
      ) : null}
    </TileWindow>
  )
}