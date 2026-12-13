import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import dayjs from 'dayjs'
import gsap from 'gsap'
import { ExternalLink } from 'lucide-react'
import encoderItLogo from '#/assets/image/encoderit-logo.png'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent } from '#/components/ui/card'
import { Separator } from '#/components/ui/separator'
import { projects } from '#/lib/projects'

gsap.registerPlugin(useGSAP)

export const Route = createFileRoute('/experience/')({
  component: ExperiencePage,
})

const experienceData = {
  employmentType: 'Full-time',
  role: 'Software Engineer (Frontend)',
  company: 'Encoder IT Limited',
  companyUrl: 'https://encoderit.net',
  logo: encoderItLogo,
  startDate: '2023-01-01',
  endDate: '2026-12-31',
  summary:
    'Focused on frontend architecture and UI engineering—developing dashboards, admin panels, and client-facing web platforms using modern JavaScript and TypeScript stacks while collaborating closely with backend and product teams.',
  responsibilities: [
    'Developed dashboard and admin panel interfaces for web applications.',
    'Built responsive user interfaces with reusable, component-based structures.',
    'Integrated frontend applications with REST APIs and backend services.',
    'Implemented UI features using modern frontend frameworks and styling tools.',
    'Collaborated with team members to deliver and refine application features.',
  ],
  coreStack: [
    'TypeScript',
    'React.js',
    'Next.js',
    'TanStack Start',
    'Tailwind CSS',
    'shadcn/ui',
    'TanStack Query',
    'Zod',
  ],
}

function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.experience-card',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    },
    { scope: containerRef },
  )

  return (
    <div className="px-4">
      <div ref={containerRef} className="mx-auto max-w-4xl py-10 space-y-8">
        <header className="space-y-3">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Experience
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Work Experience &amp; Contributions
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground font-light leading-relaxed">
            Professional experience building production dashboards, admin
            panels, and responsive frontend interfaces.
          </p>
        </header>

        <Separator />

        <Card className="experience-card shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                  >
                    {experienceData.employmentType}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="px-2.5 py-0.5 text-xs font-normal text-muted-foreground"
                  >
                    {dayjs(experienceData.startDate).format('YYYY')} &ndash;{' '}
                    {dayjs(experienceData.endDate).format('MMM YYYY')}
                  </Badge>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-foreground pt-1">
                  {experienceData.role}
                </h2>

                <p className="text-sm font-light text-muted-foreground">
                  {experienceData.company} &bull;{' '}
                  <a
                    href={experienceData.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline hover:text-ring"
                  >
                    encoderit.net
                    <ExternalLink className="size-3" />
                  </a>
                </p>
              </div>

              <div className="rounded-xl border border-border bg-white/95 px-4 py-2.5">
                <img
                  src={experienceData.logo}
                  alt={experienceData.company}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>

            <Separator />

            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              {experienceData.summary}
            </p>

            <Separator />

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Core Responsibilities
                </h3>
                <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm font-light text-muted-foreground leading-relaxed">
                  {experienceData.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    Key Systems Shipped
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {projects.map((project) => (
                      <Link
                        key={project.slug}
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                      >
                        <Badge
                          variant="secondary"
                          className="px-2.5 py-1 text-xs font-normal text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          {project.title}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    Core Stack Used
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {experienceData.coreStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="px-2.5 py-0.5 text-xs font-normal text-muted-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
