import { ImageResponse } from "next/og"

import { getPostBySlug } from "@/lib/blog"
import { site } from "@/lib/site"

export const alt = "Blog post"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const COMMAND = "oklch(0.705 0.213 47.604)"

type ImageProps = {
  params: Promise<{ slug: string }>
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export default async function PostOpenGraphImage({ params }: ImageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  const title = post?.title ?? "Blog"
  const dateLabel = post ? formatPostDate(post.date) : site.shortName

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#000000",
          color: "#ffffff",
          fontFamily: "ui-monospace, monospace",
        }}
      >
        <p style={{ fontSize: 22, letterSpacing: "0.14em", color: "#888888" }}>
          <span style={{ color: COMMAND }}>$</span>{" "}
          <span style={{ color: COMMAND }}>cat</span>{" "}
          <span style={{ color: "#ffffff" }}>
            ~/blog/{slug}.mdx
          </span>
        </p>
        <div
          style={{
            fontSize: 52,
            fontWeight: 500,
            lineHeight: 1.1,
            maxWidth: 1000,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          {title}
        </div>
        <p style={{ fontSize: 24, color: "#a3a3a3" }}>{dateLabel}</p>
      </div>
    ),
    { ...size },
  )
}