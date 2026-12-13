# jlopezxs.com

Personal site for Jordi López Ramírez — Next.js (App Router), Tailwind CSS, shadcn/ui (preset `b3lE79eFO`, UI SDK base), MDX blog, vgpu shaders, and Vercel-ready deployment.

## Develop

```bash
npm install
npm run dev
```

## Quality

```bash
npm run lint
npm run typecheck
npm run build
```

## Add a blog post

1. Create `content/blog/your-slug.mdx`
2. Add frontmatter:

```yaml
---
title: "Post title"
description: "Short summary for meta + listings"
date: "2026-01-15"
tags: ["agents", "mcp"]
draft: false
---
```

3. Write MDX body; register interactive components in `components/mdx/mdx-components.tsx` (see `content/blog/example-interactive-post.mdx`).

Posts with `draft: true` are omitted from production builds, RSS, and sitemap.