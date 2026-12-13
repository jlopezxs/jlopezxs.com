"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { BootLog } from "@/components/home/boot-log"
import { HomeCommandMenu } from "@/components/home/home-command-menu"
import { SysHeader } from "@/components/home/sys-header"
import {
  TilingWorkspace,
  type TilingWorkspaceHandle,
} from "@/components/home/tiling-workspace"
import type { ExperienceRole } from "@/lib/experience"
import { cn } from "@/lib/utils"

export function HomeShell({ roles }: { roles: ExperienceRole[] }) {
  const workspaceRef = React.useRef<TilingWorkspaceHandle>(null)
  const experienceRef = React.useRef<HTMLElement | null>(null)
  const pathname = usePathname()
  const [booted, setBooted] = React.useState(false)

  return (
    <div className="home-os-shell relative z-[1] min-h-[calc(100svh-10rem)] touch-pan-y font-mono">
      <BootLog onComplete={() => setBooted(true)} />

      <div
        className={cn(
          "relative mx-auto w-full max-w-[1100px] px-3 pt-2 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] sm:px-6",
          !booted && "opacity-100 motion-safe:opacity-0",
          booted &&
            "motion-safe:transition-opacity motion-safe:duration-200 motion-safe:opacity-100",
        )}
      >
        <SysHeader />

        <TilingWorkspace
          ref={workspaceRef}
          roles={roles}
          experienceSectionRef={experienceRef}
        />

        <HomeCommandMenu
          roles={roles}
          openRole={(id) => workspaceRef.current?.openRole(id)}
          scrollToExperience={() =>
            workspaceRef.current?.scrollToExperience()
          }
        />
      </div>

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
            Cmd+K console · Esc closes tile
          </p>
        </div>
      </nav>
    </div>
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
            ? "bg-chart-2 text-background"
            : "text-muted-foreground hover:bg-chart-2/10 hover:text-chart-2",
        )}
        aria-current={active ? "page" : undefined}
      >
        {active ? "> " : ""}
        {children}
      </Link>
    </li>
  )
}