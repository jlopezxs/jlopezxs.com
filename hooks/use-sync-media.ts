"use client"

import * as React from "react"

export function useReducedMotion() {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)")
      query.addEventListener("change", onStoreChange)
      return () => query.removeEventListener("change", onStoreChange)
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  )
}

export function useClientFlag() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

export function useWebGpuSupported() {
  return React.useSyncExternalStore(
    () => () => {},
    () => typeof navigator !== "undefined" && "gpu" in navigator,
    () => false,
  )
}