"use client"

import { useTheme } from "next-themes"
import { RiMoonLine, RiSunLine } from "@remixicon/react"

import { useClientFlag } from "@/hooks/use-sync-media"
import { cn } from "@/lib/utils"

export function ThemeModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useClientFlag()

  const isDark = mounted && resolvedTheme === "dark"
  const label = isDark ? "Light mode" : "Dark mode"

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 border border-border bg-transparent px-3 py-1.5 text-xs font-medium transition-colors",
        "hover:bg-muted/60 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none",
        className,
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? (
        <RiSunLine className="size-3.5" aria-hidden />
      ) : (
        <RiMoonLine className="size-3.5" aria-hidden />
      )}
      <span suppressHydrationWarning>{label}</span>
    </button>
  )
}