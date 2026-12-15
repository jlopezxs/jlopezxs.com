import Link from "next/link"

import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader({
  variant = "default",
}: {
  variant?: "default" | "editorial" | "terminal"
}) {
  return (
    <header
      className={cn(
        "relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10",
        variant === "editorial" && "border-b border-border/50",
        variant === "terminal" &&
          "max-w-[1100px] border-b border-border font-mono text-xs",
      )}
    >
      <Link
        href="/"
        className={cn(
          "font-medium tracking-tight transition-opacity hover:opacity-70",
          variant === "terminal" ? "text-sm text-foreground" : "text-sm",
        )}
      >
        {site.shortName}
      </Link>
      <nav aria-label="Primary">
        <Link
          href="/blog"
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            variant === "terminal"
              ? "text-[11px] hover:text-foreground"
              : "text-sm",
          )}
        >
          Blog
        </Link>
      </nav>
    </header>
  )
}