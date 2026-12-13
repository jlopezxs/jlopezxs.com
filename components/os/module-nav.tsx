"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export function ModuleNav({
  hint = "Cmd+K console",
}: {
  hint?: ReactNode
}) {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Module navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2 font-mono text-[11px] backdrop-blur-md sm:px-6",
        "pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]",
      )}
    >
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 sm:justify-between">
        <ol className="flex flex-wrap items-center gap-1">
          <NavItem href="/" active={pathname === "/"}>
            01._HOME
          </NavItem>
          <NavItem href="/blog" active={pathname.startsWith("/blog")}>
            02._BLOG
          </NavItem>
        </ol>
        <p className="hidden text-[10px] tracking-[0.12em] text-muted-foreground uppercase sm:block">
          {hint}
        </p>
      </div>
    </nav>
  )
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "inline-block px-2 py-1 transition-colors duration-100",
          active
            ? "bg-foreground text-background"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
        aria-current={active ? "page" : undefined}
      >
        {active ? <span className="text-command">{"> "}</span> : null}
        {children}
      </Link>
    </li>
  )
}