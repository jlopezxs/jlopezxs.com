import Link from "next/link"

import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader({
  variant = "default",
}: {
  variant?: "default" | "editorial"
}) {
  return (
    <header
      className={cn(
        "relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10",
        variant === "editorial" && "border-b border-border/50",
      )}
    >
      <Link
        href="/"
        className="text-sm font-medium tracking-tight transition-opacity hover:opacity-70"
      >
        {site.shortName}
      </Link>
      <nav aria-label="Primary">
        <Link
          href="/blog"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Blog
        </Link>
      </nav>
    </header>
  )
}