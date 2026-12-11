import { BellRing, CloudCog, CreditCard, DatabaseBackup } from 'lucide-react'
import { NotificationScreen, PhoneFrame } from '../components/mockups'
import { Container, Reveal, SectionHeading } from '../components/ui'

const stack = [
  {
    icon: CloudCog,
    title: 'Cloud Functions',
    text: 'Microservices run on cloud functions, so the platform stays fast and scales with every lunch rush.',
  },
  {
    icon: DatabaseBackup,
    title: 'Cloud Database',
    text: 'Your data is backed up automatically twice a day. Nothing gets lost.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    text: 'One gateway for Apple Pay, Google Pay, credit cards, PayPal and more.',
    chips: ['Apple Pay', 'Google Pay', 'Visa', 'Mastercard', 'PayPal'],
  },
  {
    icon: BellRing,
    title: 'Push Notifications',
    text: 'Real-time alerts about flash sales, new dishes and order status bring guests back.',
  },
]

export function TechStack() {
  return (
    <section className="relative mt-24 overflow-hidden bg-ink-950 py-24 sm:mt-32 sm:py-32">
      <div className="bg-dots-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 size-[600px] rounded-full bg-brand-600/25 blur-3xl" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <SectionHeading
            tone="dark"
            align="left"
            eyebrow="Under the hood"
            title="Built on a modern, reliable technology stack"
            description="The same cloud infrastructure that large platforms rely on, managed for you."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {stack.map(({ icon: Icon, title, text, chips }, i) => (
              <Reveal
                key={title}
                delay={i * 80}
                className="group rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.07]"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-600/30">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-400">{text}</p>
                {chips && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {chips.map((c) => (
                      <span key={c} className="rounded-md bg-white/8 px-2 py-1 text-[11px] font-medium text-ink-200 ring-1 ring-white/10">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150} className="relative mx-auto">
          <div className="absolute inset-0 -m-10 rounded-full bg-brand-500/20 blur-3xl" />
          <PhoneFrame className="relative h-[580px] w-[290px]">
            <NotificationScreen />
          </PhoneFrame>
        </Reveal>
      </Container>
    </section>
  )
}
