import { HomeShell } from "@/components/home/home-shell"
import { getExperienceRoles } from "@/lib/experience"

export default function HomePage() {
  const roles = getExperienceRoles()

  return <HomeShell roles={roles} />
}