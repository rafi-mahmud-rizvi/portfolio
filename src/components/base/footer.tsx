import { useState } from 'react'
import dayjs from 'dayjs'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Twitter,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '#/components/ui/badge'

type TContactItem = {
  id: 'email' | 'phone'
  label: string
  value: string
  href: string
  icon: LucideIcon
}

type TSocialLink = {
  label: string
  href: string
  icon: LucideIcon
}

const contactItems: TContactItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'personal.rafimahmudrizvi@gmail.com',
    href: 'mailto:personal.rafimahmudrizvi@gmail.com',
    icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+8801879606891',
    href: 'tel:+8801879606891',
    icon: Phone,
  },
]

const socialLinks: TSocialLink[] = [
  { label: 'GitHub', href: '', icon: Github },
  { label: 'LinkedIn', href: '', icon: Linkedin },
  { label: 'Twitter', href: '', icon: Twitter },
]

export default function Footer() {
  const [copiedId, setCopiedId] = useState<TContactItem['id'] | null>(null)

  async function handleCopy(id: TContactItem['id'], value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <footer className="mt-8 border-t border-border">
      <div className="mx-auto max-w-2xl px-4 py-12 space-y-8 text-center">
        <div className="flex flex-col items-center gap-3">
          <Badge
            variant="secondary"
            className="px-3 py-1 text-muted-foreground"
          >
            Get in touch
          </Badge>
          <p className="max-w-md text-muted-foreground font-light">
            What&apos;s next? Feel free to reach out to me if you&apos;re
            looking for a developer, have a query, or simply want to connect.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          {contactItems.map((item) => {
            const Icon = item.icon
            const isCopied = copiedId === item.id

            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                <Icon className="size-5 text-muted-foreground shrink-0" />
                <a
                  href={item.href}
                  className="text-lg sm:text-2xl font-bold tracking-tight text-foreground hover:text-muted-foreground transition-colors break-all"
                >
                  {item.value}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.value)}
                  aria-label={`Copy ${item.label}`}
                  className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
                >
                  {isCopied ? (
                    <Check className="size-4 text-lime-600" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
              </div>
            )
          })}
        </div>

        <div className="space-y-3">
          <p className="text-xs font-light text-muted-foreground">
            You may also find me on these platforms!
          </p>
          <div className="flex items-center justify-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              const hasLink = Boolean(social.href)

              return (
                <a
                  key={social.label}
                  href={social.href || '#'}
                  target={hasLink ? '_blank' : undefined}
                  rel={hasLink ? 'noreferrer' : undefined}
                  onClick={(event) => {
                    if (!hasLink) {
                      event.preventDefault()
                    }
                  }}
                  aria-label={social.label}
                  className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-muted/50 py-4 px-4 text-center text-xs font-light text-muted-foreground">
        &copy; {dayjs().year()} | Coded with ❤️ by Rafi Mahmud Rizvi
      </div>
    </footer>
  )
}
