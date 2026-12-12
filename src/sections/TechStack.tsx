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
    <section className="relative mt-24 overflow-hidden bg-accent-50 py-24 sm:mt-32 sm:py-32">

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <SectionHeading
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
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-accent-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-brand-500 text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-950">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{text}</p>
                {chips && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {chips.map((c) => (
                      <span key={c} className="rounded-md bg-cream-100 px-2 py-1 text-[11px] font-medium text-ink-700 ring-1 ring-ink-200">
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
          <PhoneFrame className="relative h-[580px] w-[290px]">
            <NotificationScreen />
          </PhoneFrame>
        </Reveal>
      </Container>
    </section>
  )
}
