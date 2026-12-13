import { useRef } from 'react'
import type { ComponentType, SVGProps } from 'react'
import { useGSAP } from '@gsap/react'
import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import ExpressIcon from '#/assets/icons/express-icon'
import MongoIcon from '#/assets/icons/mongo-icon'
import NextjsIcon from '#/assets/icons/nextjs-icon'
import ReactIcon from '#/assets/icons/react-icon'
import ShadcnIcon from '#/assets/icons/shadcn-icon'
import TailwindIcon from '#/assets/icons/tailwind-icon'
import TanstackIcon from '#/assets/icons/tanstack-icon'
import TypescriptIcon from '#/assets/icons/typescript-icon'
import { Badge } from '#/components/ui/badge'

gsap.registerPlugin(useGSAP)

export const Route = createFileRoute('/skills/')({
  component: SkillsPage,
})

type TSkillDetailItem = {
  name: string
  tag: string
  detail: string
  icon?: ComponentType<SVGProps<SVGSVGElement>>
}

type TSkillDetailCategory = {
  num: string
  id: string
  title: string
  summary: string
  items: TSkillDetailItem[]
}

const skillCategories: TSkillDetailCategory[] = [
  {
    num: '01',
    id: 'frontend',
    title: 'Frontend Architecture',
    summary:
      'Core languages and meta-frameworks for building fast, maintainable, component-driven web applications.',
    items: [
      {
        name: 'TypeScript',
        tag: 'Core',
        icon: TypescriptIcon,
        detail:
          'Strict typing, reusable generic components, route and API type inference, and safer refactoring across production codebases.',
      },
      {
        name: 'JavaScript (ES6+)',
        tag: 'Core',
        detail:
          'Modern async workflows, DOM APIs, modular architecture, and performance-conscious client logic.',
      },
      {
        name: 'React.js',
        tag: 'Primary',
        icon: ReactIcon,
        detail:
          'Reusable component architecture, custom hooks, accessible UI composition, and scalable dashboards and admin panels.',
      },
      {
        name: 'Next.js',
        tag: 'Primary',
        icon: NextjsIcon,
        detail:
          'App Router, SSR/SSG optimization, image optimization, and production web platforms.',
      },
      {
        name: 'TanStack Start',
        tag: 'Full-stack',
        icon: TanstackIcon,
        detail:
          'Type-safe file-based routing, SSR data loading, and end-to-end typed navigation with TanStack Router.',
      },
    ],
  },
  {
    num: '02',
    id: 'ui-animation',
    title: 'UI Systems & Animation',
    summary:
      'Design system implementation, responsive styling, and fluid motion choreography.',
    items: [
      {
        name: 'Tailwind CSS',
        tag: 'Styling',
        icon: TailwindIcon,
        detail:
          'Responsive utility-first layouts, custom design tokens, and consistent spacing and typography systems.',
      },
      {
        name: 'shadcn/ui',
        tag: 'Components',
        icon: ShadcnIcon,
        detail:
          'Accessible Radix-based UI primitives customized with CVA variants for admin panels and portals.',
      },
      {
        name: 'Motion (Framer Motion)',
        tag: 'Animation',
        detail:
          'Declarative UI transitions, layout animations, modals, and interactive micro-interactions.',
      },
      {
        name: 'GSAP (@gsap/react)',
        tag: 'Animation',
        detail:
          'Staggered reveals, timeline sequencing, ScrollTrigger, and React-safe cleanup with useGSAP.',
      },
    ],
  },
  {
    num: '03',
    id: 'state-forms',
    title: 'State, Forms & Validation',
    summary:
      'Predictable client stores, server-cache synchronization, and schema-validated user input.',
    items: [
      {
        name: 'TanStack Query',
        tag: 'Server State',
        icon: TanstackIcon,
        detail:
          'REST API caching, background refetching, optimistic updates, and loading/error lifecycle handling.',
      },
      {
        name: 'Zustand',
        tag: 'Client State',
        detail:
          'Lightweight global stores for UI state, filters, and cross-component workflows without boilerplate.',
      },
      {
        name: 'TanStack Store',
        tag: 'Client State',
        icon: TanstackIcon,
        detail:
          'Fine-grained reactive state management tightly integrated within the TanStack ecosystem.',
      },
      {
        name: 'Redux Toolkit',
        tag: 'Client State',
        detail:
          'Structured slices and predictable state updates for larger multi-module applications.',
      },
      {
        name: 'React Hook Form',
        tag: 'Forms',
        detail:
          'Performant uncontrolled forms with minimal re-renders for multi-step and auth flows.',
      },
      {
        name: 'TanStack Form',
        tag: 'Forms',
        icon: TanstackIcon,
        detail:
          'Type-safe, headless form state and field-level validation for complex admin interfaces.',
      },
      {
        name: 'Zod',
        tag: 'Validation',
        detail:
          'Runtime schema validation for forms, API payloads, and URL search params with automatic TS inference.',
      },
    ],
  },
  {
    num: '04',
    id: 'backend',
    title: 'Backend & Databases',
    summary:
      'Server-side JavaScript runtimes, RESTful API design, and document database modeling.',
    items: [
      {
        name: 'Node.js',
        tag: 'Runtime',
        detail:
          'Server-side execution environment for REST APIs, build tooling, and SSR web services.',
      },
      {
        name: 'Express.js',
        tag: 'API',
        icon: ExpressIcon,
        detail:
          'Routing, middleware pipelines, authentication flows, and clean REST endpoint architecture.',
      },
      {
        name: 'MongoDB',
        tag: 'Database',
        icon: MongoIcon,
        detail:
          'Document schema modeling, CRUD aggregations, and flexible data persistence for web apps.',
      },
    ],
  },
  {
    num: '05',
    id: 'tools',
    title: 'Developer Tooling',
    summary:
      'Daily collaboration, version control, API debugging, and editor workflows.',
    items: [
      {
        name: 'Git & GitHub',
        tag: 'Version Control',
        detail:
          'Branching workflows, pull requests, code reviews, and team collaboration.',
      },
      {
        name: 'Visual Studio Code',
        tag: 'IDE',
        detail:
          'TypeScript diagnostics, linting and formatting integration, and rapid refactoring.',
      },
      {
        name: 'Postman',
        tag: 'API Testing',
        detail:
          'Inspecting REST endpoints, testing auth headers and payloads, and verifying backend contracts.',
      },
    ],
  },
  {
    num: '06',
    id: 'ai',
    title: 'AI & Productivity',
    summary:
      'Leveraging modern AI assistants to accelerate architecture, debugging, and iteration.',
    items: [
      {
        name: 'ChatGPT, Claude & Gemini',
        tag: 'AI Assistants',
        detail:
          'Architecture brainstorming, edge-case analysis, code review, and rapid problem solving.',
      },
      {
        name: 'Cursor & GitHub Copilot',
        tag: 'AI Coding',
        detail:
          'Context-aware code generation, test scaffolding, and faster UI implementation.',
      },
      {
        name: 'AI-Assisted Dev & Prompt Engineering',
        tag: 'Workflow',
        detail:
          'Structured prompting and verification workflows to maintain high code quality at speed.',
      },
    ],
  },
]

const languages = [
  {
    name: 'Bengali',
    subtitle: 'Native language — fluent across all communication skills',
    levels: [
      'Reading: Excellent',
      'Writing: Excellent',
      'Listening: Excellent',
      'Speaking: Excellent',
    ],
  },
  {
    name: 'English',
    subtitle:
      'Technical documentation, team collaboration, and client communication',
    levels: [
      'Reading: Excellent',
      'Writing: Good',
      'Listening: Good',
      'Speaking: Good',
    ],
  },
]

function SkillsPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.skill-section',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    },
    { scope: containerRef },
  )

  return (
    <div className="px-4">
      <div ref={containerRef} className="mx-auto max-w-4xl py-10 space-y-10">
        <header className="space-y-3 border-b border-border pb-8">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Skills
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Technical Skills &amp; Stack
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground font-light leading-relaxed">
            Detailed breakdown of the technologies I use to architect
            dashboards, admin panels, and responsive production web
            applications—from type-safe frontend frameworks and animation to
            state management and AI workflows.
          </p>
        </header>

        <div className="divide-y divide-border">
          {skillCategories.map((category) => (
            <section
              key={category.id}
              className="skill-section py-8 first:pt-2 grid gap-6 md:grid-cols-[240px_1fr]"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-muted-foreground">
                  {category.num}
                </p>
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {category.title}
                </h2>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  {category.summary}
                </p>
              </div>

              <div className="divide-y divide-border/70">
                {category.items.map((item) => {
                  const ItemIcon = item.icon

                  return (
                    <div
                      key={item.name}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          {ItemIcon && <ItemIcon className="size-4 shrink-0" />}
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground font-light leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="self-start shrink-0 px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                      >
                        {item.tag}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <section className="skill-section pt-8 border-t border-border grid gap-6 md:grid-cols-[240px_1fr]">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-muted-foreground">07</p>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Languages
            </h2>
            <p className="text-xs text-muted-foreground font-light leading-relaxed">
              Communication proficiency across reading, writing, listening, and
              speaking.
            </p>
          </div>

          <div className="divide-y divide-border/70 border-t border-border/70 md:border-t-0">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {lang.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-light mt-0.5">
                    {lang.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {lang.levels.map((level) => (
                    <Badge
                      key={level}
                      variant="secondary"
                      className="px-2.5 py-0.5 text-xs font-normal text-secondary-foreground"
                    >
                      {level}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
