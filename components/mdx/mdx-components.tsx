import type { ComponentProps } from "react"
import type { MDXComponents } from "mdx/types"

import { AgentScopeDemo } from "@/components/mdx/agent-scope-demo"

function ProseLink({
  href,
  children,
  ...props
}: ComponentProps<"a">) {
  const isExternal = href?.startsWith("http")
  return (
    <a
      href={href}
      className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground/60"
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
      className="mt-10 text-balance text-3xl font-medium tracking-tight md:text-4xl"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mt-10 text-xl font-medium tracking-tight md:text-2xl"
      {...props}
    />
  ),
  p: (props) => (
    <p className="mt-5 text-pretty text-base leading-8 text-foreground/90" {...props} />
  ),
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-8" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-5 text-base leading-8" {...props} />
  ),
  li: (props) => <li className="text-foreground/90" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-8 border-l border-border pl-5 text-muted-foreground italic"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]"
      {...props}
    />
  ),
  a: ProseLink,
  AgentScopeDemo,
}