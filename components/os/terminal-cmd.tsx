import { cn } from "@/lib/utils"

export function TerminalCmd({
  command,
  className,
}: {
  command: string
  className?: string
}) {
  return (
    <span className={cn("font-mono text-sm", className)}>
      <span className="text-command">$</span>{" "}
      <span className="text-command">{command}</span>
    </span>
  )
}

export function CmdPrefix({ children }: { children: React.ReactNode }) {
  return <span className="text-command">{children}</span>
}