import { ArrowRight, BellRing, Check, Printer, TrendingUp } from 'lucide-react'
import { OrderingScreen, PhoneFrame } from '../components/mockups'
import { Button, Container } from '../components/ui'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* backdrop */}
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[720px] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute top-60 left-[-15%] size-[520px] rounded-full bg-saffron-100 blur-3xl" />

      <Container className="relative grid items-center gap-16 pt-16 pb-24 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-28 lg:pb-32">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pr-4 pl-1 text-sm text-ink-700 shadow-sm ring-1 ring-ink-200 backdrop-blur">
            <span className="rounded-full bg-ink-950 px-2.5 py-0.5 text-xs font-semibold text-white">netMart</span>
            Online ordering, built for restaurants
          </div>

          <h1 className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance text-ink-950 sm:text-6xl lg:text-7xl">
            The most powerful way to{' '}
            <span className="relative whitespace-nowrap text-brand-500">
              grow
              <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M3 14 Q 60 2 100 10 T 197 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".35" />
              </svg>
            </span>{' '}
            your restaurant.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-ink-500 sm:text-xl">
            FoodMart gives you your own ordering website and native apps, with payments, kitchen printing and analytics built in.
            It's flexible and simple for you and for your customers.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#pricing">
              Get started
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#features" variant="secondary">
              Discover more
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-700">
            {['Plans from $25 / month', 'Commission-based option', 'Android, iPhone & web'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-herb-100 text-herb-600">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-x-6 top-10 bottom-0 rounded-[3rem] bg-gradient-to-br from-brand-400 to-brand-600 lg:inset-x-12" />
          <div className="absolute inset-x-6 top-10 bottom-0 rounded-[3rem] bg-dots-light lg:inset-x-12" />

          <PhoneFrame className="relative mx-auto h-[600px] w-[300px]">
            <OrderingScreen />
          </PhoneFrame>

          <div className="animate-float absolute top-[330px] -left-2 hidden w-48 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink-100 sm:block lg:-left-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500">
              <TrendingUp className="size-4 text-herb-500" /> Online revenue
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-ink-950">+38%</p>
            <div className="mt-3 flex h-10 items-end gap-1">
              {[30, 42, 38, 55, 50, 68, 74, 90].map((h, i) => (
                <span
                  key={i}
                  className={i === 7 ? 'flex-1 rounded-sm bg-brand-500' : 'flex-1 rounded-sm bg-brand-100'}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="animate-float-slow absolute right-0 bottom-28 hidden w-60 rounded-2xl bg-white p-3.5 shadow-xl ring-1 ring-ink-100 sm:block lg:-right-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-ink-950 text-white">
                <Printer className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-950">Order #1042</p>
                <p className="text-xs text-ink-500">Sent to kitchen printer</p>
              </div>
            </div>
          </div>

          <div className="animate-float absolute -right-2 top-4 hidden items-center gap-2 rounded-full bg-ink-950 px-4 py-2.5 text-sm font-medium text-white shadow-xl md:flex lg:right-2">
            <BellRing className="size-4 text-brand-400" /> New order · 258 kr
          </div>
        </div>
      </Container>
    </section>
  )
}
