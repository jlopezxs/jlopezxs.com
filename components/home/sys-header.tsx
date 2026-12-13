import { site } from "@/lib/site"

const focusLine =
  site.headline.split("|").map((part) => part.trim()).pop() ?? site.headline

export function SysHeader() {
  return (
    <header className="border-b border-border font-mono text-[11px] leading-relaxed sm:text-[12px]">
      <div className="grid gap-3 py-3 sm:grid-cols-2 sm:gap-6">
        <dl className="space-y-1">
          <Row label="SYS.NAME" value="JLOPEZXS_ENV" />
          <Row
            label="STATUS"
            value="online"
            valueClassName="text-command"
          />
          <Row label="SYS.NODE" value={site.domain} />
        </dl>
        <dl className="space-y-1 sm:text-right">
          <Row label="LOCATION" value={site.location} />
          <Row label="FOCUS" value={focusLine} valueClassName="text-pretty" />
          <Row label="CONTACT" value={site.domain} />
        </dl>
      </div>
    </header>
  )
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string
  value: string
  valueClassName?: string
}) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-x-2 sm:grid-cols-[7rem_1fr] sm:justify-items-end">
      <dt className="tracking-[0.08em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className={valueClassName}>{value}</dd>
    </div>
  )
}