import { CheckCircle2, Code2, Loader2, Palette, Send, Trophy } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Container, Eyebrow, Reveal } from '../components/ui'
import { cn } from '../lib/cn'

const strengths = [
  { icon: Trophy, title: '20+ years of experience', text: 'Building e-commerce solutions since long before online ordering was the norm.' },
  { icon: Code2, title: 'Skilled, responsible developers', text: 'A team that takes ownership of your platform and its uptime.' },
  { icon: Palette, title: 'Creative designers', text: 'Thoughtful interfaces that make your restaurant look its best.' },
]

type Fields = { name: string; email: string; phone: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email address.'
  if (f.phone && !/^[+\d][\d\s()-]{5,}$/.test(f.phone)) e.phone = 'Please enter a valid phone number.'
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    // Demo only: no backend is connected, so we simulate the request.
    setTimeout(() => setStatus('sent'), 1100)
  }

  return (
    <section id="contact" className="relative scroll-mt-8 overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="bg-dots-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[560px] rounded-full bg-brand-600/30 blur-3xl" />

      <Container className="relative grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow tone="dark">Why work with us</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl">
              Let us take your business to the next level.
            </h2>
          </Reveal>

          <div className="mt-12 space-y-4">
            {strengths.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90} className="flex gap-5 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-400">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} className="rounded-3xl bg-white p-7 shadow-2xl sm:p-10">
          {status === 'sent' ? (
            <div className="flex h-full min-h-[440px] flex-col items-center justify-center text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-herb-100 text-herb-600">
                <CheckCircle2 className="size-8" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-ink-950">Message received!</h3>
              <p className="mt-2 max-w-sm text-ink-500">Thanks, {fields.name.split(' ')[0]}. Our team will get back to you shortly.</p>
              <button
                onClick={() => {
                  setFields({ name: '', email: '', phone: '', message: '' })
                  setStatus('idle')
                }}
                className="mt-8 text-sm font-semibold text-brand-600 underline-offset-4 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3 className="font-display text-3xl font-bold text-ink-950">Let's work together</h3>
              <p className="mt-2 text-ink-500">Send us a message and we'll reply within one business day.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name}>
                  <input value={fields.name} onChange={update('name')} autoComplete="name" placeholder="Jane Andersson" className={inputClass(errors.name)} />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input type="email" value={fields.email} onChange={update('email')} autoComplete="email" placeholder="jane@restaurant.com" className={inputClass(errors.email)} />
                </Field>
                <Field label="Phone" optional error={errors.phone} className="sm:col-span-2">
                  <input type="tel" value={fields.phone} onChange={update('phone')} autoComplete="tel" placeholder="+46 70 123 45 67" className={inputClass(errors.phone)} />
                </Field>
                <Field label="Message" error={errors.message} className="sm:col-span-2">
                  <textarea rows={5} value={fields.message} onChange={update('message')} placeholder="Tell us about your restaurant and what you need…" className={cn(inputClass(errors.message), 'resize-none')} />
                </Field>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-4 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(242_85_44/0.6)] transition-all hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  )
}

function inputClass(error?: string) {
  return cn(
    'w-full rounded-xl bg-cream-50 px-4 py-3 text-ink-950 ring-1 transition-shadow outline-none placeholder:text-ink-400 focus:bg-white focus:ring-2',
    error ? 'ring-brand-500 focus:ring-brand-500' : 'ring-ink-200 focus:ring-brand-400',
  )
}

function Field({
  label,
  error,
  optional,
  className,
  children,
}: {
  label: string
  error?: string
  optional?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-2 flex items-center justify-between text-sm font-medium text-ink-700">
        {label}
        {optional && <span className="text-xs font-normal text-ink-400">Optional</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-brand-600">{error}</span>}
    </label>
  )
}
