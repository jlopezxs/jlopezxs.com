"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import type { ExperienceRole } from "@/lib/experience"

type HomeCommandMenuProps = {
  roles: ExperienceRole[]
  openRole: (id: string) => void
  scrollToExperience: () => void
}

export function HomeCommandMenu({
  roles,
  openRole,
  scrollToExperience,
}: HomeCommandMenuProps) {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const { setTheme, resolvedTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  function run(action: () => void) {
    action()
    setOpen(false)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command console"
      description="Navigate the home shell"
    >
      <Command>
        <CommandInput placeholder="type a command (try: help)" />
        <CommandList>
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="navigation">
            <CommandItem onSelect={() => run(() => router.push("/"))}>
              open ./
            </CommandItem>
            <CommandItem onSelect={() => run(() => router.push("/blog"))}>
              open /blog
            </CommandItem>
            <CommandItem onSelect={() => run(scrollToExperience)}>
              ls ./experience
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="experience">
            {roles.map((role) => (
              <CommandItem
                key={role.id}
                onSelect={() => run(() => openRole(role.id))}
              >
                open {role.filename}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="system">
            <CommandItem
              onSelect={() =>
                run(() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark"),
                )
              }
            >
              toggle theme
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  // noop — surfaces hints in the palette footer
                })
              }
            >
              help
              <CommandShortcut>?</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <p className="border-t border-border px-3 py-2 font-mono text-[10px] text-muted-foreground">
          help: ls experience · open &lt;file&gt; · Cmd/Ctrl+K · Esc closes a tile
        </p>
      </Command>
      <Link href="/blog" className="sr-only">
        Blog
      </Link>
    </CommandDialog>
  )
}