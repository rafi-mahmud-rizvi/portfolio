import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { Send } from 'lucide-react'
import { z } from 'zod'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Textarea } from '#/components/ui/textarea'
import { cn } from '#/lib/utils'

const inquiryTopics = [
  'Full-time Frontend Role',
  'Freelance / Contract Project',
  'Collaboration / General Query',
] as const

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  topic: z.enum(inquiryTopics),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
})

type TContactFormValues = z.infer<typeof contactSchema>

const defaultContactValues: TContactFormValues = {
  name: '',
  email: '',
  topic: inquiryTopics[0],
  message: '',
}

function getFieldError(errors: unknown[]): string | undefined {
  const first = errors[0]
  if (!first) return undefined
  if (typeof first === 'string') return first
  if (typeof first === 'object' && 'message' in first) {
    const msg = (first as { message?: unknown }).message
    return typeof msg === 'string' ? msg : undefined
  }
  return undefined
}

export default function ContactFormCard({ className }: { className?: string }) {
  const [submittedData, setSubmittedData] = useState<TContactFormValues | null>(
    null,
  )

  const form = useForm({
    defaultValues: defaultContactValues,
    validators: {
      onBlur: contactSchema,
      onSubmit: contactSchema,
    },
    onSubmit: async ({ value }) => {
      setSubmittedData(value)

      const subject = encodeURIComponent(`[Portfolio] ${value.topic}`)
      const body = encodeURIComponent(
        `Name: ${value.name}\nEmail: ${value.email}\nTopic: ${value.topic}\n\n${value.message}`,
      )

      window.location.href = `mailto:personal.rafimahmudrizvi@gmail.com?subject=${subject}&body=${body}`
      form.reset()
    },
  })

  return (
    <Card className={cn('shadow-sm', className)}>
      <CardHeader>
        <CardTitle className="text-lg text-foreground">
          Send a Message
        </CardTitle>
        <CardDescription className="text-xs font-light text-muted-foreground">
          Fill out the form below to compose an email directly with your inquiry
          details.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            void form.handleSubmit()
          }}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="name">
              {(field) => {
                const errorMsg = getFieldError(field.state.meta.errors)

                return (
                  <div className="space-y-1.5">
                    <Label
                      htmlFor={field.name}
                      className="text-xs font-medium text-foreground"
                    >
                      Your Name
                    </Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="John Doe"
                      aria-invalid={Boolean(errorMsg)}
                    />
                    {errorMsg && (
                      <p className="text-xs text-destructive">{errorMsg}</p>
                    )}
                  </div>
                )
              }}
            </form.Field>

            <form.Field name="email">
              {(field) => {
                const errorMsg = getFieldError(field.state.meta.errors)

                return (
                  <div className="space-y-1.5">
                    <Label
                      htmlFor={field.name}
                      className="text-xs font-medium text-foreground"
                    >
                      Your Email
                    </Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errorMsg)}
                    />
                    {errorMsg && (
                      <p className="text-xs text-destructive">{errorMsg}</p>
                    )}
                  </div>
                )
              }}
            </form.Field>
          </div>

          <form.Field name="topic">
            {(field) => {
              const errorMsg = getFieldError(field.state.meta.errors)

              return (
                <div className="space-y-1.5">
                  <Label
                    htmlFor="topic-select"
                    className="text-xs font-medium text-foreground"
                  >
                    Inquiry Type
                  </Label>
                  <Select
                    value={field.state.value}
                    onValueChange={(value) => {
                      field.handleChange(value as TContactFormValues['topic'])
                      field.handleBlur()
                    }}
                  >
                    <SelectTrigger
                      id="topic-select"
                      className="w-full"
                      aria-invalid={Boolean(errorMsg)}
                    >
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      {inquiryTopics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                          {topic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errorMsg && (
                    <p className="text-xs text-destructive">{errorMsg}</p>
                  )}
                </div>
              )
            }}
          </form.Field>

          <form.Field name="message">
            {(field) => {
              const errorMsg = getFieldError(field.state.meta.errors)

              return (
                <div className="space-y-1.5">
                  <Label
                    htmlFor={field.name}
                    className="text-xs font-medium text-foreground"
                  >
                    Message
                  </Label>
                  <Textarea
                    id={field.name}
                    name={field.name}
                    rows={4}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Tell me about the role or project..."
                    aria-invalid={Boolean(errorMsg)}
                  />
                  {errorMsg && (
                    <p className="text-xs text-destructive">{errorMsg}</p>
                  )}
                </div>
              )
            }}
          </form.Field>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {submittedData ? (
              <span className="text-xs font-light text-lime-700 dark:text-lime-400">
                Prepared email for &ldquo;{submittedData.topic}&rdquo; from{' '}
                {submittedData.name}.
              </span>
            ) : (
              <span className="text-xs font-light text-muted-foreground">
                Validated with Zod &amp; TanStack Form
              </span>
            )}

            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting}
                  className="text-xs font-normal cursor-pointer"
                >
                  Send Message
                  <Send className="size-3.5" />
                </Button>
              )}
            </form.Subscribe>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
