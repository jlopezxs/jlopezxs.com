import { ImageResponse } from "next/og"

import { getPostBySlug } from "@/lib/blog"
import { site } from "@/lib/site"

export const alt = "Blog post"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: 72,
          background:
            "linear-gradient(160deg, #0f1519 0%, #172027 48%, #101820 100%)",
          color: "#eef3f6",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <p style={{ fontSize: 26, letterSpacing: "0.18em", opacity: 0.5 }}>
          {site.domain.toUpperCase()} / BLOG
        </p>
        <div style={{ fontSize: 58, fontWeight: 500, lineHeight: 1.08, maxWidth: 980 }}>
          {title}
        </div>
        <p style={{ fontSize: 28, opacity: 0.62 }}>{dateLabel}</p>
      </div>
    ),
    { ...size },
  )
}