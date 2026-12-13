import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import gsap from 'gsap'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Separator } from '#/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { projects } from '#/lib/projects'
import type { TProjectType } from '#/lib/projects'

gsap.registerPlugin(useGSAP)

export const Route = createFileRoute('/projects/')({
  component: ProjectsListPage,
})

type TFilterTab = 'All' | TProjectType

const filterTabs: TFilterTab[] = ['All', 'Client App', 'Admin Panel']

function ProjectsListPage() {
  const [activeFilter, setActiveFilter] = useState<TFilterTab>('All')
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.type === activeFilter)

  useGSAP(
    () => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    },
    { scope: gridRef, dependencies: [activeFilter] },
  )

  return (
    <div className="px-4">
      <div className="mx-auto max-w-4xl py-10 space-y-8">
        <header className="space-y-3">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Projects
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Projects &amp; Case Studies
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground font-light leading-relaxed">
            Explore production web platforms and admin dashboards deployed on
            Vercel. Open any project for full highlights and live preview.
          </p>

          <div className="pt-2">
            <Tabs
              value={activeFilter}
              onValueChange={(value) => setActiveFilter(value as TFilterTab)}
            >
              <TabsList>
                {filterTabs.map((tab) => {
                  const count =
                    tab === 'All'
                      ? projects.length
                      : projects.filter((p) => p.type === tab).length

                  return (
                    <TabsTrigger
                      key={tab}
                      value={tab}
                      className="text-xs px-3 cursor-pointer"
                    >
                      {tab} ({count})
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </Tabs>
          </div>
        </header>

        <Separator />

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <Card
              key={project.slug}
              className="project-card py-0 shadow-sm flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="bg-muted/60 border-b border-border p-4">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full aspect-16/10 object-cover rounded-lg border border-border shadow-xs"
                    />
                  ) : (
                    <div className="w-full aspect-16/10 rounded-lg bg-background border border-border shadow-xs flex flex-col overflow-hidden">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-border bg-muted/60">
                        <span className="size-2 rounded-full bg-muted-foreground/40" />
                        <span className="size-2 rounded-full bg-muted-foreground/40" />
                        <span className="size-2 rounded-full bg-muted-foreground/40" />
                        <span className="ml-1.5 text-xs text-muted-foreground truncate">
                          {project.url.replace('https://', '')}
                        </span>
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center gap-1">
                        <span className="text-xs font-light text-muted-foreground">
                          {project.framework}
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {project.title}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <CardHeader className="pt-5 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-semibold text-foreground leading-snug">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                        className="text-foreground hover:text-ring hover:underline"
                      >
                        {project.title}
                      </Link>
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      className="shrink-0 text-xs font-normal text-secondary-foreground"
                    >
                      {project.type}
                    </Badge>
                  </div>
                  <CardDescription className="text-xs font-light text-muted-foreground leading-relaxed">
                    {project.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="px-2.5 py-0.5 text-xs font-normal text-secondary-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="border-t border-border py-4 justify-between gap-2">
                <Button asChild size="sm" className="text-xs font-normal">
                  <Link to="/projects/$slug" params={{ slug: project.slug }}>
                    View Details
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="text-xs font-normal text-muted-foreground hover:text-foreground"
                >
                  <a href={project.url} target="_blank" rel="noreferrer">
                    Live
                    <ExternalLink className="size-3.5" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
