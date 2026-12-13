"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const scopes = ["Scope 1", "Scope 2", "Scope 3"] as const

export function AgentScopeDemo() {
  const [active, setActive] = React.useState<(typeof scopes)[number]>("Scope 2")

  return (
    <MotionSafePanel className="not-prose my-10">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Interactive example
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Toggle a reporting scope. This component is embedded in MDX.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {scopes.map((scope) => (
          <Button
            key={scope}
            type="button"
            size="sm"
            variant={active === scope ? "default" : "outline"}
            onClick={() => setActive(scope)}
          >
            {scope}
          </Button>
        ))}
      </div>
      <div
        className={cn(
          "mt-4 border border-border/80 bg-background/50 px-4 py-3 text-sm backdrop-blur-sm",
          "dark:bg-background/30",
        )}
      >
        Active scope: <span className="font-medium text-foreground">{active}</span>
      </div>
    </MotionSafePanel>
  )
}

function MotionSafePanel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "rounded-none border border-border/80 bg-card/40 p-5 shadow-[0_20px_60px_-40px_oklch(0_0_0/0.35)] backdrop-blur-md",
        "dark:border-white/10 dark:bg-card/20",
        className,
      )}
    >
      {children}
    </section>
  )
}
