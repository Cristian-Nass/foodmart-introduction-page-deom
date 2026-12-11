import { Bike, CirclePause, Coins, Store, WifiOff } from 'lucide-react'
import { BrowserMockup, OrderingScreen, PhoneFrame } from '../components/mockups'
import { Container, Reveal, SectionHeading } from '../components/ui'

const points = [
  { icon: Bike, title: 'Delivery or pick-up', text: 'Let guests choose how they get their food, per order.' },
  { icon: WifiOff, title: 'Offline mode', text: 'Browse the menu even when the connection drops.' },
  { icon: CirclePause, title: 'Pause ordering anytime', text: 'Kitchen at capacity? Pause orders with one switch.' },
  { icon: Store, title: 'Flexible delivery', text: 'Use your own drivers or an alternative delivery partner.' },
  { icon: Coins, title: 'Your pricing model', text: 'Pick a fixed monthly fee or a commission per order.' },
]

export function MobileApp() {
  return (
    <section className="relative overflow-hidden bg-cream-100 py-24 sm:py-32">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative order-last pb-16 lg:order-first lg:pr-10">
          <BrowserMockup />
          <div className="absolute -right-2 -bottom-4 origin-bottom-right scale-75 sm:right-4 sm:scale-100 lg:-right-4">
            <PhoneFrame className="h-[400px] w-[200px]">
              <div className="h-[633px] w-[300px] origin-top-left scale-[0.6]">
                <OrderingScreen />
              </div>
            </PhoneFrame>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Your brand, your app"
            title="Your own mobile application"
            description="A native app with your name on the home screen, paired with a matching website. Guests order directly from you and keep coming back."
          />
          <ul className="mt-10 space-y-5">
            {points.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 70} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-brand-500 shadow-sm ring-1 ring-ink-200/70">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-ink-950">{title}</p>
                  <p className="mt-0.5 text-ink-500">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
