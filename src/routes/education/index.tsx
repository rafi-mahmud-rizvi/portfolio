import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { Badge } from '#/components/ui/badge'
import { Separator } from '#/components/ui/separator'

gsap.registerPlugin(useGSAP)

export const Route = createFileRoute('/education/')({
  component: EducationPage,
})

type TEducationItem = {
  level: string
  degree: string
  institution: string
  location: string
  year: string
  result: string
  highlights: string[]
}

const educations: TEducationItem[] = [
  {
    level: "Bachelor's Degree",
    degree: 'BSc in Computer Science & Engineering',
    institution: 'Southeast University',
    location: 'Dhaka',
    year: '2022',
    result: 'CGPA: 3.02 / 4.00',
    highlights: [
      'Completed undergraduate coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and Software Engineering.',
      'Built academic web and software projects focusing on structured architecture, problem solving, and clean UI implementation.',
    ],
  },
  {
    level: 'Higher Secondary',
    degree: 'Higher Secondary Certificate (HSC) – Science',
    institution: 'Rangpur Government College',
    location: 'Rangpur',
    year: '2013',
    result: 'GPA: 4.10 / 5.00',
    highlights: [
      'Completed higher secondary studies in the Science group with focus on Higher Mathematics, Physics, and Chemistry.',
      'Strengthened analytical reasoning and quantitative problem-solving skills ahead of engineering studies.',
    ],
  },
  {
    level: 'Secondary School',
    degree: 'Secondary School Certificate (SSC) – Science',
    institution: 'Collectorate School and College',
    location: 'Rangpur',
    year: '2011',
    result: 'GPA: 4.25 / 5.00',
    highlights: [
      'Completed secondary education in the Science track with strong academic performance.',
      'Built foundational skills in mathematics, logical thinking, and computer fundamentals.',
    ],
  },
]

function EducationPage() {
  const timelineRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.education-item',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    },
    { scope: timelineRef },
  )

  return (
    <div className="px-4">
      <div className="mx-auto max-w-4xl py-10 space-y-10">
        <header className="space-y-3">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Education
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Academic Background
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground font-light leading-relaxed">
            My formal academic path from science foundations in Rangpur to
            graduating with a Bachelor of Science in Computer Science &amp;
            Engineering in Dhaka.
          </p>
        </header>

        <Separator />

        <div ref={timelineRef} className="relative">
          {educations.map((edu, index) => {
            const isLast = index === educations.length - 1

            return (
              <div
                key={edu.degree}
                className="education-item relative flex gap-4 sm:gap-8"
              >
                <div className="w-24 sm:w-36 shrink-0 text-right pt-0.5">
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

                <div
                  className={`flex-1 ${isLast ? 'pb-0' : 'pb-10'} space-y-3`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {edu.level}
                    </Badge>
                    <span className="text-xs font-light text-muted-foreground">
                      {edu.institution} &bull; {edu.location}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    {edu.degree}
                  </h2>

                  <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm font-light text-muted-foreground leading-relaxed">
                    {edu.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
