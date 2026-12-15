"use client"

import { usePathname } from "next/navigation"

import { SiteHeader } from "@/components/site-header"

export function SiteHeaderClient() {
  const pathname = usePathname()
  return (
    <SiteHeader
      variant={
        pathname === "/" || pathname.startsWith("/blog")
          ? "terminal"
          : "default"
      }
    />
  )
}