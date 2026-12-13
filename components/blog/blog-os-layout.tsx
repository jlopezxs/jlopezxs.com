"use client"

import type { PostMeta } from "@/lib/blog"

import { OsCommandMenu } from "@/components/os/os-command-menu"
import { ModuleNav } from "@/components/os/module-nav"
import { SysHeader } from "@/components/home/sys-header"

export function BlogOsLayout({
  posts,
  children,
}: {
  posts: PostMeta[]
  children: React.ReactNode
}) {
  return (
    <div className="home-os-shell relative z-[1] min-h-[calc(100svh-8rem)] touch-pan-y font-mono">
      <div className="relative mx-auto w-full max-w-[1100px] px-3 pt-2 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] sm:px-6">
        <SysHeader />
        {children}
      </div>
      <ModuleNav
        hint={
          <>
            <span className="text-command">Cmd+K</span> console · posts
          </>
        }
      />
      <OsCommandMenu posts={posts} />
    </div>
  )
}