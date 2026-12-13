import { getAllPosts } from "@/lib/blog"
import { site } from "@/lib/site"

export async function GET() {
  const posts = getAllPosts()

  const items = posts
    .map((post) => {
      const url = `${site.url}/blog/${post.slug}`
      return `<item>
  <title><![CDATA[${post.title}]]></title>
  <link>${url}</link>
  <guid>${url}</guid>
  <description><![CDATA[${post.description}]]></description>
  <pubDate>${new Date(post.date).toUTCString()}</pubDate>
</item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${site.name}</title>
  <link>${site.url}</link>
  <description>${site.headline}</description>
  ${items}
</channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  })
}