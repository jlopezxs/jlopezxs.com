"use client"

import * as React from "react"
import { RiCloseLine } from "@remixicon/react"

import { useReducedMotion } from "@/hooks/use-sync-media"
import { cn } from "@/lib/utils"

type TileWindowProps = {
  title: string
  focused?: boolean
  onClose?: () => void
  dismissible?: boolean
  onDismiss?: () => void
  children: React.ReactNode
  className?: string
  bodyClassName?: string
  role?: "region" | "dialog"
  "aria-label"?: string
  "aria-labelledby"?: string
  dialogRef?: React.RefObject<HTMLDivElement | null>
  id?: string
  /** When false, content participates in page scroll (profile tile). */
  bodyScrollable?: boolean
}

const DISMISS_THRESHOLD_PX = 96

export function TileWindow({
  title,
  focused = false,
  onClose,
  dismissible = false,
  onDismiss,
  children,
  className,
  bodyClassName,
  role = "region",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  dialogRef,
  id,
  bodyScrollable,
}: TileWindowProps) {
  const scrollableBody = bodyScrollable ?? dismissible
  const reducedMotion = useReducedMotion()
  const titleId = React.useId()
  const dragRef = React.useRef({ pointerId: -1, startX: 0, startY: 0, dx: 0, dy: 0 })
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
  const [dragging, setDragging] = React.useState(false)

  function resetOffset() {
    setOffset({ x: 0, y: 0 })
  }

  function handleClose() {
    resetOffset()
    onClose?.()
    onDismiss?.()
  }

  function onTitlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!dismissible) {
      return
    }
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      dy: 0,
    }
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onTitlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dismissible || dragRef.current.pointerId !== event.pointerId) {
      return
    }
    const dx = event.clientX - dragRef.current.startX
    const dy = event.clientY - dragRef.current.startY
    dragRef.current.dx = dx
    dragRef.current.dy = dy
    setOffset({ x: Math.max(0, dx), y: Math.max(0, dy) })
  }

  function onTitlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!dismissible || dragRef.current.pointerId !== event.pointerId) {
      return
    }
    const { dx, dy } = dragRef.current
    setDragging(false)
    event.currentTarget.releasePointerCapture(event.pointerId)
    const shouldDismiss =
      dx > DISMISS_THRESHOLD_PX || dy > DISMISS_THRESHOLD_PX
    if (shouldDismiss) {
      handleClose()
    } else {
      resetOffset()
    }
  }

  const transform =
    offset.x > 0 || offset.y > 0
      ? `translate(${offset.x}px, ${offset.y}px)`
      : undefined

  return (
    <div
      id={id}
      ref={dialogRef}
      role={role}
      aria-modal={role === "dialog" ? true : undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby ?? titleId}
      className={cn(
        "flex min-h-0 min-w-0 flex-col border bg-card/80 backdrop-blur-sm",
        focused ? "border-command" : "border-border",
        !dragging && !reducedMotion && "transition-[border-color,transform,opacity] duration-200 ease-out",
        className,
      )}
      style={{ transform, opacity: dragging ? 0.92 : 1 }}
    >
      <div
        id={titleId}
        className={cn(
          "flex h-7 shrink-0 cursor-grab items-center gap-2 border-b border-border bg-muted/40 px-2 active:cursor-grabbing",
          dismissible && "touch-pan-y",
        )}
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        onPointerCancel={onTitlePointerUp}
      >
        <span className="min-w-0 flex-1 truncate font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
          {title}
        </span>
        {onClose ? (
          <span
            role="presentation"
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="inline-flex size-5 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-command hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-command"
              aria-label={`Close ${title}`}
              onClick={handleClose}
            >
              <RiCloseLine className="size-3.5" aria-hidden />
            </button>
          </span>
        ) : null}
      </div>
      <div
        className={cn(
          "touch-pan-y px-3 py-3 font-mono text-[13px] leading-relaxed",
          scrollableBody
            ? "min-h-0 flex-1 overflow-y-auto overscroll-contain"
            : "overflow-visible",
          bodyClassName,
        )}
        onWheel={
          scrollableBody && dismissible
            ? (event) => {
                if (event.deltaY >= 0) {
                  return
                }
                const node = event.currentTarget
                if (node.scrollTop <= 0 && event.deltaY < -48) {
                  handleClose()
                }
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  )
}