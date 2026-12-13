import { useRef, useState } from 'react'
import type { ComponentType, SVGProps } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Code2, Layers, Palette, Server, Sparkles, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ExpressIcon from '#/assets/icons/express-icon'
import MongoIcon from '#/assets/icons/mongo-icon'
import NextjsIcon from '#/assets/icons/nextjs-icon'
import ReactIcon from '#/assets/icons/react-icon'
import ShadcnIcon from '#/assets/icons/shadcn-icon'
import TailwindIcon from '#/assets/icons/tailwind-icon'
import TanstackIcon from '#/assets/icons/tanstack-icon'
import TypescriptIcon from '#/assets/icons/typescript-icon'
import { Badge } from '#/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { cn } from '#/lib/utils'

gsap.registerPlugin(useGSAP)

type TSkillCategoryId =
  'frontend' | 'ui-animation' | 'state-forms' | 'backend' | 'tools' | 'ai'

type TSkillTab = 'all' | TSkillCategoryId

type TSkillItem = {
  name: string
  icon?: ComponentType<SVGProps<SVGSVGElement>>
}

type TSkillGroup = {
  id: TSkillCategoryId
  title: string
  description: string
  icon: LucideIcon
  items: TSkillItem[]
}

const skillGroups: TSkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Building scalable, type-safe web interfaces and production apps.',
    icon: Code2,
    items: [
      { name: 'TypeScript', icon: TypescriptIcon },
      { name: 'JavaScript' },
      { name: 'React.js', icon: ReactIcon },
      { name: 'Next.js', icon: NextjsIcon },
      { name: 'TanStack Start', icon: TanstackIcon },
    ],
  },
  {
    id: 'ui-animation',
    title: 'UI & Animation',
    description:
      'Crafting responsive design systems and smooth micro-interactions.',
    icon: Palette,
    items: [
      { name: 'Tailwind CSS', icon: TailwindIcon },
      { name: 'shadcn/ui', icon: ShadcnIcon },
      { name: 'Motion (Framer Motion)' },
      { name: 'GSAP (@gsap/react)' },
    ],
  },
  {
    id: 'state-forms',
    title: 'State, Forms & Validation',
    description:
      'Managing client/server state, complex forms, and schema validation.',
    icon: Layers,
    items: [
      { name: 'Zustand' },
      { name: 'TanStack Store', icon: TanstackIcon },
      { name: 'Redux Toolkit' },
      { name: 'TanStack Query', icon: TanstackIcon },
      { name: 'React Hook Form' },
      { name: 'TanStack Form', icon: TanstackIcon },
      { name: 'Zod' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description:
      'Integrating REST APIs, backend services, and document databases.',
    icon: Server,
    items: [
      { name: 'Node.js' },
      { name: 'Express.js', icon: ExpressIcon },
      { name: 'MongoDB', icon: MongoIcon },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description:
      'Version control, API testing, and daily development workflow.',
    icon: Wrench,
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Visual Studio Code' },
      { name: 'Postman' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Productivity',
    description:
      'Accelerating engineering workflows with AI-assisted development.',
    icon: Sparkles,
    items: [
      { name: 'ChatGPT' },
      { name: 'Claude' },
      { name: 'Gemini' },
      { name: 'Cursor' },
      { name: 'GitHub Copilot' },
      { name: 'AI-assisted development' },
      { name: 'Prompt engineering' },
    ],
  },
]

const skillTabs: Array<{ id: TSkillTab; label: string }> = [
  { id: 'all', label: 'All' },
  ...skillGroups.map((group) => ({ id: group.id, label: group.title })),
]

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<TSkillTab>('all')
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeTab)

  useGSAP(
    () => {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    },
    { scope: containerRef, dependencies: [activeTab] },
  )

  return (
    <section className="mx-auto max-w-2xl py-8 space-y-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <Badge variant="secondary" className="px-3 py-1 text-muted-foreground">
          Skills
        </Badge>
        <p className="text-muted-foreground font-light">
          The skills, tools and technologies I work with:
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {skillTabs.map((tab) => {
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer border',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-secondary/70 text-muted-foreground border-transparent hover:bg-secondary hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        ref={containerRef}
        className={cn(
          'grid gap-4',
          filteredGroups.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1',
        )}
      >
        {filteredGroups.map((group) => {
          const CategoryIcon = group.icon

          return (
            <Card key={group.id} className="skill-card shadow-sm">
              <CardHeader className="pb-1">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground">
                    <CategoryIcon className="size-4" />
                  </span>
                  <CardTitle className="text-base text-foreground">
                    {group.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-xs font-light text-muted-foreground">
                  {group.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const ItemIcon = item.icon

                    return (
                      <Badge
                        key={item.name}
                        variant="secondary"
                        className="px-2.5 py-1 text-xs font-normal text-secondary-foreground gap-1.5"
                      >
                        {ItemIcon && <ItemIcon className="size-3.5" />}
                        <span>{item.name}</span>
                      </Badge>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
