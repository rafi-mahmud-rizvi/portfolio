import SkillsSection from '#/components/base/skills-section'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/skills/')({
  component: SkillsPage,
})

function SkillsPage() {
  return (
    <div className="px-4">
      <SkillsSection />
    </div>
  )
}
