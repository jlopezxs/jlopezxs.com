"use client"

import * as React from "react"

import { useClientFlag, useReducedMotion } from "@/hooks/use-sync-media"
import { cn } from "@/lib/utils"

const BOOT_STORAGE_KEY = "jlopezxs-home-boot-seen"

const BOOT_LINES = [
  "JLOPEZXS_ENV init…",
  "loading profile module",
  "linking experience index",
  "ok",
]

export function BootLog({ onComplete }: { onComplete?: () => void }) {
  const mounted = useClientFlag()
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = React.useState(false)
  const [lineIndex, setLineIndex] = React.useState(0)

  React.useEffect(() => {
    if (!mounted) {
      return
    }
    if (reducedMotion || sessionStorage.getItem(BOOT_STORAGE_KEY)) {
      onComplete?.()
      return
    }
    sessionStorage.setItem(BOOT_STORAGE_KEY, "1")
    const frame = window.requestAnimationFrame(() => setVisible(true))
    return () => window.cancelAnimationFrame(frame)
  }, [mounted, onComplete, reducedMotion])

  React.useEffect(() => {
    if (!visible || reducedMotion) {
      return
    }
    if (lineIndex >= BOOT_LINES.length) {
      const done = window.setTimeout(() => {
        setVisible(false)
        onComplete?.()
      }, 280)
      return () => window.clearTimeout(done)
    }
    const timer = window.setTimeout(
      () => setLineIndex((value) => value + 1),
      lineIndex === 0 ? 220 : 300,
    )
    return () => window.clearTimeout(timer)
  }, [lineIndex, onComplete, reducedMotion, visible])

  if (!visible) {
    return null
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-background/95 p-6 font-mono text-[13px] motion-reduce:hidden"
      aria-live="polite"
      aria-busy={lineIndex < BOOT_LINES.length}
    >
      <pre className="w-full max-w-md text-left leading-relaxed text-muted-foreground">
        <span className="block text-muted-foreground">{`  ___  _ ____  ___  ____ __  __`}</span>
        <span className="block text-muted-foreground">{` / _ \\| |  _ \\| _ \\|__  |  \\/  |`}</span>
        <span className="block text-muted-foreground">{`| |_| | | |_) |  _/  / /| |\\/| |`}</span>
        <span className="block mb-4 text-muted-foreground">{` \\___/|_|____/|_|   /_/ |_|  |_|`}</span>
        {BOOT_LINES.slice(0, lineIndex).map((line, index) => (
          <span
            key={line}
            className={cn("block", index === lineIndex - 1 && "text-foreground")}
          >
            <span className="text-command">{">"}</span> {line}
          </span>
        ))}
      </pre>
    </div>
  )
}