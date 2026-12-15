import { HomeShell } from "@/components/home/home-shell"
import { getAllPosts } from "@/lib/blog"
import { getExperienceRoles } from "@/lib/experience"

export default function HomePage() {
  const roles = getExperienceRoles()
  const posts = getAllPosts()

  return <HomeShell roles={roles} posts={posts} />
}