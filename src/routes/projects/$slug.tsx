import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  Monitor,
  Smartphone,
} from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Separator } from '#/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { projects } from '#/lib/projects'

export const Route = createFileRoute('/projects/$slug')({
  component: ProjectDetailsPage,
})

type TPreviewViewport = 'desktop' | 'mobile'

function ProjectDetailsPage() {
  const { slug } = Route.useParams()
  const [showLiveFrame, setShowLiveFrame] = useState(true)
  const [viewport, setViewport] = useState<TPreviewViewport>('desktop')

  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined

  if (!project) {
    return (
      <div className="px-4">
        <div className="mx-auto max-w-2xl py-16">
          <Card className="shadow-sm text-center">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">
                Project not found
              </CardTitle>
              <CardDescription className="text-muted-foreground font-light">
                The project you are looking for does not exist or may have been
                moved.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild size="sm">
                <Link to="/projects">
                  <ArrowLeft className="size-3.5" />
                  Back to Projects
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  return (
    <div className="px-4">
      <div className="mx-auto max-w-4xl py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="text-xs font-normal text-muted-foreground hover:text-foreground"
          >
            <Link to="/projects">
              <ArrowLeft className="size-3.5" />
              Back to Projects
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowLiveFrame((prev) => !prev)}
              className="text-xs font-normal text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {showLiveFrame ? (
                <>
                  <EyeOff className="size-3.5" />
                  Hide Live Preview
                </>
              ) : (
                <>
                  <Eye className="size-3.5" />
                  Show Live Preview
                </>
              )}
            </Button>

            <Button asChild size="sm" className="text-xs font-normal">
              <a href={project.url} target="_blank" rel="noreferrer">
                Open Live Project
                <ExternalLink className="size-3.5" />
              </a>
            </Button>
          </div>
        </div>

        <Card className="py-0 shadow-sm overflow-hidden">
          <div className="bg-muted/60 border-b border-border p-4 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-muted-foreground hover:text-foreground truncate"
              >
                {project.url}
              </a>

              {showLiveFrame && (
                <Tabs
                  value={viewport}
                  onValueChange={(value) =>
                    setViewport(value as TPreviewViewport)
                  }
                >
                  <TabsList className="h-8">
                    <TabsTrigger
                      value="desktop"
                      className="text-xs px-2.5 cursor-pointer"
                    >
                      <Monitor className="size-3.5" />
                      Desktop
                    </TabsTrigger>
                    <TabsTrigger
                      value="mobile"
                      className="text-xs px-2.5 cursor-pointer"
                    >
                      <Smartphone className="size-3.5" />
                      Mobile
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              )}
            </div>

            {showLiveFrame ? (
              <div className="flex justify-center">
                <div
                  className={`${
                    viewport === 'mobile' ? 'w-full max-w-sm' : 'w-full'
                  } rounded-xl border border-border bg-background overflow-hidden shadow-sm transition-all`}
                >
                  <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border bg-muted/60">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-muted-foreground/40" />
                      <span className="size-2 rounded-full bg-muted-foreground/40" />
                      <span className="size-2 rounded-full bg-muted-foreground/40" />
                    </div>
                    <span className="text-xs text-muted-foreground truncate">
                      {project.url.replace('https://', '')}
                    </span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-muted-foreground hover:text-foreground shrink-0"
                    >
                      New Tab
                    </a>
                  </div>
                  <iframe
                    title={`${project.title} live preview`}
                    src={project.url}
                    className="w-full h-[460px] bg-white"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-16/10 object-cover rounded-xl border border-border shadow-sm"
              />
            ) : (
              <div className="w-full aspect-16/9 rounded-xl bg-background border border-border shadow-sm flex flex-col items-center justify-center p-6 text-center gap-2">
                <Badge
                  variant="secondary"
                  className="text-xs font-normal text-secondary-foreground"
                >
                  {project.type} &bull; {project.framework}
                </Badge>
                <p className="text-base font-semibold text-foreground">
                  {project.title}
                </p>
                <p className="text-xs font-light text-muted-foreground max-w-md">
                  Click &ldquo;Show Live Preview&rdquo; or &ldquo;Open Live
                  Project&rdquo; above to view the deployed application.
                </p>
              </div>
            )}

            {showLiveFrame && (
              <p className="text-xs font-light text-muted-foreground text-center">
                If the embedded frame is restricted by browser/deployment
                headers, use &ldquo;Open Live Project&rdquo; above to view it
                directly.
              </p>
            )}
          </div>

          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="text-xs font-normal text-secondary-foreground"
                >
                  {project.type}
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs font-normal text-muted-foreground"
                >
                  {project.framework}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {project.title}
              </h1>
            </div>

            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              {project.description}
            </p>

            <Separator />

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2.5">
                <h2 className="text-sm font-semibold text-foreground">
                  Key Highlights
                </h2>
                <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm font-light text-muted-foreground">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-sm font-semibold text-foreground">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="px-2.5 py-1 text-xs font-normal text-secondary-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {prevProject ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="text-xs font-normal text-muted-foreground hover:text-foreground"
            >
              <Link to="/projects/$slug" params={{ slug: prevProject.slug }}>
                <ArrowLeft className="size-3.5" />
                {prevProject.title}
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {nextProject && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="text-xs font-normal text-muted-foreground hover:text-foreground"
            >
              <Link to="/projects/$slug" params={{ slug: nextProject.slug }}>
                {nextProject.title}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
