"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { startMist } from "@/components/shader/start-mist"
import { useReducedMotion, useWebGpuSupported } from "@/hooks/use-sync-media"
import { cn } from "@/lib/utils"

export function ShaderBackdrop({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const reducedMotion = useReducedMotion()
  const webGpuSupported = useWebGpuSupported()
  const showCanvas = !reducedMotion && webGpuSupported

  React.useEffect(() => {
    if (!showCanvas) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const isDark = resolvedTheme === "dark"
    return startMist(canvas, { isDark })
  }, [showCanvas, resolvedTheme])

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 transition-colors duration-500",
          "bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.93_0.02_220/0.9),transparent_70%)]",
          "dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.28_0.03_230/0.85),transparent_70%)]",
        )}
      />
      <canvas
        ref={canvasRef}
        className={cn(
          "absolute inset-0 h-full w-full mix-blend-soft-light transition-opacity duration-500",
          showCanvas ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  )
}