import Link from "next/link"

import { ShaderBackdrop } from "@/components/shader/shader-backdrop"
import {
  experience,
  formatExperienceRange,
  site,
} from "@/lib/site"

export default function HomePage() {
  return (
    <div className="relative min-h-[calc(100svh-12rem)]">
      <ShaderBackdrop />
      <div className="relative mx-auto w-full max-w-2xl px-6 py-16 md:px-0 md:py-24">
        <p className="text-3xl font-medium tracking-tight md:text-4xl">
          {site.name}
        </p>
        <p className="mt-4 text-pretty text-base leading-8 text-muted-foreground md:text-lg">
          {site.headline}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{site.location}</p>

        <p className="mt-12 text-sm">
          <Link
            href="/blog"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            Blog
          </Link>
        </p>

        <section aria-labelledby="experience-heading" className="mt-20 space-y-12">
          <h2 id="experience-heading" className="sr-only">
            Experience
          </h2>
          {experience.map((entry) => (
            <div key={entry.company}>
              <h3 className="text-lg font-medium tracking-tight">
                {entry.company}
              </h3>
              <ul className="mt-4 space-y-8">
                {entry.roles.map((role) => (
                  <li
                    key={`${entry.company}-${role.title}-${role.start}`}
                    className="space-y-1 text-sm leading-7"
                  >
                    <p className="text-foreground/90">{role.title}</p>
                    {"employmentType" in role && role.employmentType ? (
                      <p className="text-muted-foreground">
                        {role.employmentType}
                      </p>
                    ) : null}
                    <p className="text-muted-foreground">
                      {formatExperienceRange(role.start, role.end)}
                    </p>
                    {role.location ? (
                      <p className="text-muted-foreground">{role.location}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}