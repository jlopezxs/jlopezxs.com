"use client"

import * as React from "react"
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
import type { PostMeta } from "@/lib/blog"

export type OsCommandExperience = {
  id: string
  filename: string
}

type OsCommandMenuProps = {
  posts?: PostMeta[]
  experience?: OsCommandExperience[]
  onOpenExperience?: (id: string) => void
  onScrollExperience?: () => void
}

export function OsCommandMenu({
  posts = [],
  experience = [],
  onOpenExperience,
  onScrollExperience,
}: OsCommandMenuProps) {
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
      description="Navigate the site shell"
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
            {onScrollExperience ? (
              <CommandItem onSelect={() => run(onScrollExperience)}>
                ls ./experience
              </CommandItem>
            ) : null}
          </CommandGroup>
          {posts.length > 0 ? (
            <>
              <CommandSeparator />
              <CommandGroup heading="writing">
                {posts.map((post) => (
                  <CommandItem
                    key={post.slug}
                    onSelect={() =>
                      run(() => router.push(`/blog/${post.slug}`))
                    }
                  >
                    cat ~/blog/{post.slug}.mdx
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          ) : null}
          {experience.length > 0 && onOpenExperience ? (
            <>
              <CommandSeparator />
              <CommandGroup heading="experience">
                {experience.map((role) => (
                  <CommandItem
                    key={role.id}
                    onSelect={() => run(() => onOpenExperience(role.id))}
                  >
                    open {role.filename}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          ) : null}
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
                  // surfaces help in footer hint
                })
              }
            >
              help
              <CommandShortcut>?</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <p className="border-t border-border px-3 py-2 font-mono text-[10px] text-muted-foreground">
          help: open paths · cat posts · Cmd/Ctrl+K
        </p>
      </Command>
    </CommandDialog>
  )
}