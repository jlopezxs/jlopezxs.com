import details from "@/content/experience/details.json"

import {
  experience,
  formatExperienceRange,
  type ExperienceEntry,
} from "@/lib/site"

export type ExperiencePlaceholder = {
  id: string
  label: string
  hint: string
}

export type ExperienceRoleDetails = {
  summary: string | null
  placeholders: ExperiencePlaceholder[]
}

export type ExperienceRole = {
  id: string
  company: string
  title: string
  start: string
  end: string
  location?: string
  employmentType?: string
  filename: string
  details: ExperienceRoleDetails
}

const detailsMap = details as Record<string, ExperienceRoleDetails>

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function experienceRoleId(
  entry: Pick<ExperienceEntry, "company">,
  role: Pick<ExperienceEntry["roles"][number], "start">,
) {
  return `${slugify(entry.company)}-${slugify(role.start)}`
}

function roleFilename(company: string, title: string) {
  const ext = company === "Manglai" ? ".app" : ".role"
  return `${slugify(company)}__${slugify(title)}${ext}`
}

const defaultDetails: ExperienceRoleDetails = {
  summary: null,
  placeholders: [
    {
      id: "summary",
      label: "role summary",
      hint: "Add details in content/experience/details.json.",
    },
  ],
}

export function getExperienceRoles(): ExperienceRole[] {
  const roles: ExperienceRole[] = []

  for (const entry of experience) {
    for (const role of entry.roles) {
      const id = experienceRoleId(entry, role)
      roles.push({
        id,
        company: entry.company,
        title: role.title,
        start: role.start,
        end: role.end,
        location: role.location,
        employmentType: role.employmentType,
        filename: roleFilename(entry.company, role.title),
        details: detailsMap[id] ?? defaultDetails,
      })
    }
  }

  return roles
}

export function formatRoleRange(role: Pick<ExperienceRole, "start" | "end">) {
  return formatExperienceRange(role.start, role.end)
}