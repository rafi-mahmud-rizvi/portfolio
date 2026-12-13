import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react'
import ContactFormCard from '#/components/base/contact-form-card'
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

gsap.registerPlugin(useGSAP)

export const Route = createFileRoute('/contact/')({
  component: ContactPage,
})

function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.contact-card',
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
    { scope: containerRef },
  )

  async function handleCopy(field: 'email' | 'phone', value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div className="px-4">
      <div ref={containerRef} className="mx-auto max-w-4xl py-10 space-y-8">
        <header className="space-y-3">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Contact Me
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Let&apos;s Work Together
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground font-light leading-relaxed">
            Have a frontend engineering role, product idea, or collaboration in
            mind? Reach out directly or send a message below.
          </p>
        </header>

        <Separator />

        <div className="grid gap-6 md:grid-cols-[1fr_1.35fr] items-start">
          <Card className="contact-card shadow-sm">
            <CardHeader className="space-y-2">
              <Badge
                variant="outline"
                className="w-fit border-lime-500 text-lime-600 dark:text-lime-400 text-xs"
              >
                <span className="size-1.5 rounded-full bg-lime-600 dark:bg-lime-400" />
                Available for hire
              </Badge>
              <CardTitle className="text-lg text-foreground">
                Direct Contact
              </CardTitle>
              <CardDescription className="text-xs font-light text-muted-foreground">
                Rafi Mahmud Rizvi &bull; Software Engineer (Frontend)
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Separator />

              <div className="space-y-1">
                <p className="text-xs font-light text-muted-foreground flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  Email
                </p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="mailto:personal.rafimahmudrizvi@gmail.com"
                    className="text-xs sm:text-sm font-medium text-foreground hover:text-ring break-all"
                  >
                    personal.rafimahmudrizvi@gmail.com
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() =>
                      handleCopy('email', 'personal.rafimahmudrizvi@gmail.com')
                    }
                    aria-label="Copy email address"
                    className="shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="size-3.5 text-lime-600" />
                    ) : (
                      <Copy className="size-3.5 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-light text-muted-foreground flex items-center gap-1.5">
                  <Phone className="size-3.5" />
                  Phone
                </p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="tel:+8801879606891"
                    className="text-xs sm:text-sm font-medium text-foreground hover:text-ring"
                  >
                    +8801879606891
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => handleCopy('phone', '+8801879606891')}
                    aria-label="Copy phone number"
                    className="shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="size-3.5 text-lime-600" />
                    ) : (
                      <Copy className="size-3.5 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-light text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  Location
                </p>
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  Rangpur, Bangladesh
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-light text-muted-foreground flex items-center gap-1.5">
                  <Globe className="size-3.5" />
                  Languages
                </p>
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  Bengali (Native), English (Proficient)
                </p>
              </div>
            </CardContent>
          </Card>

          <ContactFormCard className="contact-card" />
        </div>
      </div>
    </div>
  )
}
