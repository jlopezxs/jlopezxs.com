import type { ComponentProps } from "react"
import type { MDXComponents } from "mdx/types"

import { AgentScopeDemo } from "@/components/mdx/agent-scope-demo"

function ProseLink({ href, children, ...props }: ComponentProps<"a">) {
  const isExternal = href?.startsWith("http")
  return (
    <a
      href={href}
      className="cmd-link decoration-border"
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      {...props}
    >
      {children}
    </a>
  )
}

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1
      className="mt-10 text-balance text-2xl font-medium tracking-tight md:text-3xl"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mt-10 border-b border-border pb-1 font-mono text-sm tracking-[0.06em] text-foreground uppercase"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-8 font-mono text-[13px] text-foreground" {...props} />
  ),
  p: (props) => (
    <p className="mt-5 text-pretty text-foreground/92" {...props} />
  ),
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-5" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-5" {...props} />
  ),
  li: (props) => <li className="text-foreground/90" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-8 border-l-2 border-command/70 bg-muted/30 px-4 py-2 text-muted-foreground italic"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto border border-border bg-muted/40 p-4 font-mono text-[13px] leading-relaxed text-foreground"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded-none bg-muted px-1 py-0.5 font-mono text-[0.88em] text-foreground"
      {...props}
    />
  ),
  table: (props) => (
    <div className="mt-6 overflow-x-auto border border-border">
      <table className="w-full font-mono text-[13px]" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-border bg-muted/50 px-3 py-2 text-left text-[11px] tracking-wide uppercase"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-border px-3 py-2" {...props} />
  ),
  hr: (props) => <hr className="mt-10 border-border" {...props} />,
  img: ({ alt, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element -- MDX content images
    <img
      className="mt-8 border border-border"
      alt={alt ?? ""}
      {...props}
    />
  ),
  a: ProseLink,
  AgentScopeDemo,
}