export const site = {
  name: "Jordi López Ramírez",
  shortName: "Jordi López",
  domain: "jlopezxs.com",
  url: "https://jlopezxs.com",
  headline:
    "Co-Founder & Engineering Lead at Manglai | AI-Powered environmental platform",
  location: "Spain",
  footerTagline:
    "Co-Founder & Engineering Lead at Manglai | AI-Powered environmental platform",
} as const

export type ExperienceEntry = {
  company: string
  roles: {
    title: string
    start: string
    end: string
    location?: string
    employmentType?: string
  }[]
}

export const experience: ExperienceEntry[] = [
  {
    company: "Manglai",
    roles: [
      {
        title: "Co-Founder & Engineering Lead",
        employmentType: "Full-time",
        start: "Oct 2023",
        end: "Present",
        location: "Barcelona, Catalonia, Spain · Remote",
      },
    ],
  },
  {
    company: "Colvin",
    roles: [
      {
        title: "Senior Software Engineer",
        employmentType: "Full-time",
        start: "Nov 2019",
        end: "Feb 2024",
        location: "Greater Barcelona Metropolitan Area · Remote",
      },
    ],
  },
  {
    company: "Softonic",
    roles: [
      {
        title: "Senior Software Engineer",
        start: "Mar 2016",
        end: "Nov 2019",
        location: "Greater Barcelona Metropolitan Area",
      },
      {
        title: "Frontend Engineer",
        start: "Oct 2015",
        end: "Mar 2016",
        location: "Barcelona y alrededores, España",
      },
    ],
  },
  {
    company: "Privalia",
    roles: [
      {
        title: "Frontend Developer",
        start: "Apr 2015",
        end: "Oct 2015",
        location: "Calle Llull, 113-119, 08005 de Barcelona",
      },
    ],
  },
]

export function formatExperienceRange(start: string, end: string) {
  if (end === "Present") {
    return `${start}–`
  }
  return `${start} – ${end}`
}