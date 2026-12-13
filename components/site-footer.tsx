import Link from "next/link"

import { ThemeModeToggle } from "@/components/theme-mode-toggle"
import { site } from "@/lib/site"

const footerLinks = {
  site: [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
  ],
  topics: [
    { href: "/blog", label: "Writing" },
    { href: "/blog?tag=agents", label: "Agents" },
    { href: "/blog?tag=mcp", label: "MCP" },
  ],
} as const

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-border/70">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Site
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerLinks.site.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/85 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Topics
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerLinks.topics.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-foreground/85 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 max-w-xl text-pretty text-base font-medium tracking-tight md:text-lg">
          {site.footerTagline}
        </p>

        <div className="mt-8">
          <ThemeModeToggle />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none overflow-hidden border-t border-border/40 px-6 pb-0 select-none"
      >
        <p className="footer-wordmark text-center font-sans leading-none font-medium tracking-tighter">
          jlopezxs
        </p>
      </div>
    </footer>
  )
}