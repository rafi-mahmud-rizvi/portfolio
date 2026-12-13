import ExpressIcon from '#/assets/icons/express-icon'
import MongoIcon from '#/assets/icons/mongo-icon'
import NextjsIcon from '#/assets/icons/nextjs-icon'
import ReactIcon from '#/assets/icons/react-icon'
import ShadcnIcon from '#/assets/icons/shadcn-icon'
import TailwindIcon from '#/assets/icons/tailwind-icon'
import TanstackIcon from '#/assets/icons/tanstack-icon'
import TypescriptIcon from '#/assets/icons/typescript-icon'
import encoderItLogo from '#/assets/image/encoderit-logo.png'
import profileImage from '#/assets/image/profile.jpg'
import ContactFormCard from '#/components/base/contact-form-card'
import SkillsSection from '#/components/base/skills-section'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent } from '#/components/ui/card'
import { projects } from '#/lib/projects'
import { createFileRoute } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

const experiences = [
  {
    company: 'Encoder IT Limited',
    logo: encoderItLogo,
    role: 'Software Engineer (Frontend)',
    startDate: '2023-01-01',
    endDate: '2026-12-31',
    highlights: [
      'Developed dashboard and admin panel interfaces for web applications.',
      'Built responsive user interfaces with reusable, component-based structures.',
      'Integrated frontend applications with REST APIs and backend services.',
      'Implemented UI features using modern frontend frameworks and styling tools.',
      'Collaborated with team members to deliver and refine application features.',
    ],
  },
]

const educations = [
  {
    degree: 'BSc in Computer Science & Engineering',
    institution: 'Southeast University, Dhaka',
    year: '2022',
    result: 'CGPA: 3.02 / 4.00',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) – Science',
    institution: 'Rangpur Government College, Rangpur',
    year: '2013',
    result: 'GPA: 4.10 / 5.00',
  },
  {
    degree: 'Secondary School Certificate (SSC) – Science',
    institution: 'Collectorate School and College, Rangpur',
    year: '2011',
    result: 'GPA: 4.25 / 5.00',
  },
]

function Home() {
  return (
    <div className="px-4">
      <div className="mx-auto max-w-2xl py-12 space-y-8">
        <div className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-4">
          <img
            className="size-28 rounded-full object-top object-cover border border-border shrink-0"
            src={profileImage}
            alt="Rafi Mahmud Rizvi"
          />
          <div className="flex-1 space-y-2">
            <h2 className="text-4xl tracking-tight font-black capitalize text-foreground">
              rafi mahmud rizvi
            </h2>
            <p className="text-muted-foreground text-sm font-light">
              <strong className="font-medium">Frontend web engineer</strong> |
              📍 Rangpur, Bangladesh
            </p>
            <Badge
              variant="outline"
              className="border-lime-500 text-lime-600 text-xs mt-4"
            >
              <div className="size-1.5 bg-lime-600 rounded-full" />
              Available for hire
            </Badge>
          </div>
        </div>
        <div className="space-y-3 text-muted-foreground font-light max-w-2xl">
          <p>
            I’m a multi-disciplinary frontend engineer focused on performance,
            UI engineering, and building scalable web interfaces that ship
            reliably in production.
          </p>
          <p>
            As a frontend web engineer, here are my current favorite tech stack:
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <TypescriptIcon className="size-7" />
            <ReactIcon className="size-7" />
            <TailwindIcon className="size-7" />
            <ShadcnIcon className="size-5" />
            <TanstackIcon className="size-7" />
            <NextjsIcon className="size-7" />
            <ExpressIcon className="size-7" />
            <MongoIcon className="size-7" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-2xl py-8 space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Experience
          </Badge>
          <p className="text-muted-foreground font-light">
            Here is a quick summary of my most recent experiences:
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((experience) => (
            <Card key={experience.company} className="shadow-sm">
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="rounded-lg bg-white/95 p-1.5 dark:px-2.5">
                    <img
                      src={experience.logo}
                      alt={experience.company}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground font-light shrink-0">
                    {dayjs(experience.startDate).format('YYYY')} -{' '}
                    {dayjs(experience.endDate).format('MMM YYYY')}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-base font-semibold text-foreground">
                    {experience.role}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm font-light text-muted-foreground">
                    {experience.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-2xl py-8 space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Projects
          </Badge>
          <p className="text-muted-foreground font-light">
            Some of the noteworthy projects I have built:
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1

            return (
              <Card key={project.url} className="py-0 shadow-sm">
                <div className="grid md:grid-cols-2">
                  <div
                    className={`bg-muted/60 p-6 sm:p-8 flex items-center justify-center ${
                      isReversed ? 'md:order-2' : ''
                    }`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full aspect-16/10 object-cover rounded-xl shadow-md border border-border"
                      />
                    ) : (
                      <div className="w-full aspect-16/10 rounded-xl bg-background shadow-sm border border-border flex flex-col overflow-hidden">
                        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-muted/60">
                          <span className="size-2 rounded-full bg-muted-foreground/40" />
                          <span className="size-2 rounded-full bg-muted-foreground/40" />
                          <span className="size-2 rounded-full bg-muted-foreground/40" />
                          <span className="ml-2 text-[11px] text-muted-foreground truncate">
                            {project.url.replace('https://', '')}
                          </span>
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center p-4 text-center gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            {project.title}
                          </span>
                          <span className="text-xs font-light text-muted-foreground">
                            Preview image coming soon
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col justify-center gap-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm font-light text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="px-3 py-1 text-xs font-normal text-secondary-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${project.title}`}
                        className="inline-flex text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="mx-auto max-w-2xl py-8 space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Education
          </Badge>
          <p className="text-muted-foreground font-light">
            My academic background and qualifications:
          </p>
        </div>

        <div className="relative">
          {educations.map((edu, index) => {
            const isLast = index === educations.length - 1

            return (
              <div key={edu.degree} className="relative flex gap-4 sm:gap-6">
                <div className="w-28 sm:w-32 shrink-0 text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {edu.year}
                  </p>
                  <p className="text-xs font-light text-muted-foreground mt-0.5">
                    {edu.result}
                  </p>
                </div>

                <div className="relative flex flex-col items-center">
                  <span className="mt-1.5 size-3 rounded-full border-2 border-foreground bg-background shrink-0 z-10" />
                  {!isLast && (
                    <span className="w-px flex-1 bg-border -mb-1.5" />
                  )}
                </div>

                <div className={`flex-1 ${isLast ? 'pb-0' : 'pb-8'}`}>
                  <h3 className="text-base font-semibold text-foreground leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-light text-muted-foreground mt-1">
                    {edu.institution}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <SkillsSection />

      <div className="mx-auto max-w-2xl py-8 space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Contact
          </Badge>
          <p className="text-muted-foreground font-light">
            Have a question or want to work together? Send me a message:
          </p>
        </div>

        <ContactFormCard />
      </div>
    </div>
  )
}
