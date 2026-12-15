"use client"

import * as React from "react"

import { BootLog } from "@/components/home/boot-log"
import { SysHeader } from "@/components/home/sys-header"
import {
  TilingWorkspace,
  type TilingWorkspaceHandle,
} from "@/components/home/tiling-workspace"
import { ModuleNav } from "@/components/os/module-nav"
import { OsCommandMenu } from "@/components/os/os-command-menu"
import type { ExperienceRole } from "@/lib/experience"
import type { PostMeta } from "@/lib/blog"
import { cn } from "@/lib/utils"

export function HomeShell({
  roles,
  posts,
}: {
  roles: ExperienceRole[]
  posts: PostMeta[]
}) {
  const workspaceRef = React.useRef<TilingWorkspaceHandle>(null)
  const experienceRef = React.useRef<HTMLElement | null>(null)
  const [booted, setBooted] = React.useState(false)
  const experienceCommands = React.useMemo(
    () =>
      roles.map((role) => ({
        id: role.id,
        filename: role.filename,
      })),
    [roles],
  )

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

        <OsCommandMenu
          posts={posts}
          experience={experienceCommands}
          onOpenExperience={(id) => workspaceRef.current?.openRole(id)}
          onScrollExperience={() => workspaceRef.current?.scrollToExperience()}
        />
      </div>

      <ModuleNav
        hint={
          <>
            <span className="text-command">Cmd+K</span> console · Esc closes tile
          </>
        }
      />
    </div>
  )
}