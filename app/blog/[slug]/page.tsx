import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"

import { mdxComponents } from "@/components/mdx/mdx-components"
import { ShaderBackdrop } from "@/components/shader/shader-backdrop"
import { getAllPosts, getPostBySlug } from "@/lib/blog"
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

  return (
    <div className="relative">
      <ShaderBackdrop className="opacity-70" />
      <article className="relative mx-auto w-full max-w-2xl px-6 py-14 md:px-0 md:py-20">
        <Link
          href="/blog"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Blog
        </Link>

        <header className="mt-10 border-b border-border/60 pb-10">
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </p>
          <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight md:text-5xl">
            {post.title}
          </h1>
          {post.draft ? (
            <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Example / draft — not published for production readers
            </p>
          ) : null}
          <p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">
            {post.description}
          </p>
        </header>

        <div className="prose-like mt-12 max-w-none">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>

        {related.length > 0 ? (
          <footer className="mt-16 border-t border-border/60 pt-10">
            <p className="text-sm font-medium">More writing</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {related.slice(0, 3).map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="hover:text-foreground"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </footer>
        ) : null}
      </article>
    </div>
  )
}