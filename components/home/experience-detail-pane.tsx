import type { ExperienceRole } from "@/lib/experience"
import { formatRoleRange } from "@/lib/experience"

export function ExperienceDetailPane({ role }: { role: ExperienceRole }) {
  const { details } = role

  return (
    <div className="space-y-4 text-[13px]">
      <section aria-labelledby={`${role.id}-meta`}>
        <p
          id={`${role.id}-meta`}
          className="border-b border-border pb-1 text-[11px] tracking-[0.12em] text-muted-foreground uppercase"
        >
          {`// metadata`}
        </p>
        <dl className="mt-2 space-y-1.5">
          <div className="grid grid-cols-[5.5rem_1fr] gap-x-2">
            <dt className="text-muted-foreground">role</dt>
            <dd>{role.title}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-x-2">
            <dt className="text-muted-foreground">company</dt>
            <dd className="text-chart-2">{role.company}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-x-2">
            <dt className="text-muted-foreground">dates</dt>
            <dd>{formatRoleRange(role)}</dd>
          </div>
          {role.employmentType ? (
            <div className="grid grid-cols-[5.5rem_1fr] gap-x-2">
              <dt className="text-muted-foreground">type</dt>
              <dd>{role.employmentType}</dd>
            </div>
          ) : null}
          {role.location ? (
            <div className="grid grid-cols-[5.5rem_1fr] gap-x-2">
              <dt className="text-muted-foreground">location</dt>
              <dd className="text-pretty">{role.location}</dd>
            </div>
          ) : null}
        </dl>
      </section>

      {details.summary ? (
        <section aria-labelledby={`${role.id}-summary`}>
          <p
            id={`${role.id}-summary`}
            className="border-b border-border pb-1 text-[11px] tracking-[0.12em] text-muted-foreground uppercase"
          >
            {`// summary`}
          </p>
          <p className="mt-2 text-pretty text-foreground/90">{details.summary}</p>
        </section>
      ) : null}

      {details.placeholders.map((block) => (
        <section key={block.id} aria-labelledby={`${role.id}-${block.id}`}>
          <p
            id={`${role.id}-${block.id}`}
            className="border-b border-border pb-1 text-[11px] tracking-[0.12em] text-muted-foreground uppercase"
          >
            {`// ${block.label}`}
          </p>
          <p className="mt-2 border border-dashed border-border bg-muted/20 px-3 py-2 text-[12px] text-muted-foreground">
            <span className="text-chart-2">[placeholder]</span> {block.hint}
          </p>
        </section>
      ))}
    </div>
  )
}