"use client"

import * as React from "react"
import Link from "next/link"

import { ExperienceDetailPane } from "@/components/home/experience-detail-pane"
import { TileWindow } from "@/components/home/tile-window"
import { useFocusTrap } from "@/components/home/use-focus-trap"
import type { ExperienceRole } from "@/lib/experience"
import { formatRoleRange } from "@/lib/experience"
import { site } from "@/lib/site"
import { useReducedMotion } from "@/hooks/use-sync-media"
import { cn } from "@/lib/utils"

export type TilingWorkspaceHandle = {
  openRole: (id: string) => void
  closeRole: () => void
  scrollToExperience: () => void
}

type TilingWorkspaceProps = {
  roles: ExperienceRole[]
  experienceSectionRef?: React.RefObject<HTMLElement | null>
  onOpenChange?: (roleId: string | null) => void
}

function findRole(roles: ExperienceRole[], id: string | null) {
  if (!id) {
    return null
  }
  return roles.find((role) => role.id === id) ?? null
}

export const TilingWorkspace = React.forwardRef<
  TilingWorkspaceHandle,
  TilingWorkspaceProps
>(function TilingWorkspace(
  { roles, experienceSectionRef, onOpenChange },
  ref,
) {
  const reducedMotion = useReducedMotion()
  const [openRoleId, setOpenRoleId] = React.useState<string | null>(null)
  const lastTriggerRef = React.useRef<HTMLButtonElement | null>(null)
  const detailRef = React.useRef<HTMLDivElement | null>(null)
  const openRole = findRole(roles, openRoleId)

  const setOpen = React.useCallback(
    (id: string | null) => {
      setOpenRoleId(id)
      onOpenChange?.(id)
    },
    [onOpenChange],
  )

  React.useImperativeHandle(ref, () => ({
    openRole: (id: string) => {
      setOpen(id)
    },
    closeRole: () => {
      setOpen(null)
      lastTriggerRef.current?.focus()
    },
    scrollToExperience: () => {
      experienceSectionRef?.current?.scrollIntoView({ behavior: "smooth" })
    },
  }))

  useFocusTrap(detailRef, Boolean(openRole))

  React.useEffect(() => {
    if (!openRoleId) {
      return
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpen(null)
        lastTriggerRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openRoleId, setOpen])

  function openFromList(id: string, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger
    setOpen(id)
  }

  function closeDetail() {
    setOpen(null)
    lastTriggerRef.current?.focus()
  }

  const transitionClass = reducedMotion
    ? ""
    : "transition-[grid-template-columns,grid-template-rows,opacity,transform] duration-300 ease-out"

  return (
    <div
      className={cn(
        "grid gap-2 max-md:min-h-0 md:min-h-[min(70vh,720px)]",
        openRole
          ? "grid-cols-1 md:grid-cols-2 md:grid-rows-1"
          : "grid-cols-1",
        transitionClass,
      )}
    >
      <TileWindow
        title="~/profile"
        focused={!openRole}
        bodyScrollable={false}
        className={cn(
          openRole ? "min-h-[40vh] md:min-h-0" : "min-h-0",
          openRole && "max-md:max-h-[28vh] max-md:opacity-80",
        )}
      >
        <IntroPanel />

        <section
          ref={experienceSectionRef}
          id="experience"
          aria-labelledby="experience-heading"
          className="mt-6 border-t border-border pt-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="experience-heading"
              className="font-mono text-sm text-chart-2"
            >
              <span className="text-muted-foreground">$</span> ls ./experience
            </h2>
            <p className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {`// click to tile-open`}
            </p>
          </div>

          <ul className="mt-3 space-y-0 border border-border" role="list">
            {roles.map((role) => {
              const isOpen = openRoleId === role.id
              return (
                <li key={role.id} className="border-b border-border last:border-b-0">
                  <button
                    type="button"
                    className={cn(
                      "grid w-full gap-1 px-3 py-2.5 text-left font-mono text-[13px] transition-colors duration-100",
                      "hover:bg-chart-2/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-chart-2",
                      isOpen && "bg-chart-2/10",
                    )}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? "experience-detail-tile" : undefined}
                    onClick={(event) =>
                      openFromList(role.id, event.currentTarget)
                    }
                  >
                    <span className="text-chart-2">{role.filename}</span>
                    <span className="text-[12px] text-muted-foreground">
                      {role.title} · {formatRoleRange(role)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <p className="mt-4 text-[13px]">
            <Link
              href="/blog"
              className="text-chart-2 underline-offset-4 hover:underline"
            >
              ./blog
            </Link>
            <span className="text-muted-foreground"> — writing</span>
          </p>
        </section>
      </TileWindow>

      {openRole ? (
        <TileWindow
          dialogRef={detailRef}
          role="dialog"
          title={openRole.company}
          focused
          dismissible
          onClose={closeDetail}
          onDismiss={closeDetail}
          id="experience-detail-tile"
          className={cn(
            "max-md:fixed max-md:inset-x-3 max-md:top-[calc(var(--header-offset,3.5rem)+0.5rem)] max-md:bottom-[calc(3.25rem+env(safe-area-inset-bottom,0px))] max-md:z-30 max-md:min-h-0",
            !reducedMotion &&
              "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-300",
          )}
          bodyClassName="text-[13px]"
        >
          <ExperienceDetailPane role={openRole} />
        </TileWindow>
      ) : null}
    </div>
  )
})

function IntroPanel() {
  return (
  <section aria-labelledby="whoami-heading">
    <h1 id="whoami-heading" className="font-mono text-sm text-chart-2">
      <span className="text-muted-foreground">$</span> whoami
    </h1>
    <p className="mt-3 text-pretty font-mono text-sm font-semibold italic tracking-tight md:text-[15px]">
      {site.headline}
    </p>
    <p className="mt-2 font-mono text-[13px] leading-relaxed text-muted-foreground">
      {site.name} · {site.location}
    </p>
  </section>
  )
}