import { ArrowRight, Check } from 'lucide-react'
import { StorefrontMockup } from '../components/StorefrontMockup'
import { Button, Container } from '../components/ui'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="relative pt-16 pb-24 sm:pt-24 lg:pt-28 lg:pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pr-4 pl-1 text-sm text-ink-700 shadow-sm ring-1 ring-ink-200 backdrop-blur">
            <span className="rounded-full bg-ink-950 px-2.5 py-0.5 text-xs font-semibold text-white">netMart</span>
            Online ordering, built for restaurants
          </div>

          <h1 className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance text-ink-950 sm:text-6xl lg:text-7xl">
            The most powerful way to{' '}
            <span className="relative whitespace-nowrap text-accent-500">
              grow
              <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M3 14 Q 60 2 100 10 T 197 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".35" />
              </svg>
            </span>{' '}
            <span className="text-brand-500">your restaurant.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-ink-500 sm:text-xl">
            FoodMart gives you your own ordering website and native apps, with payments, kitchen printing and analytics built in.
            It's flexible and simple for you and for your customers.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#pricing">
              Get started
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#features" variant="secondary">
              Discover more
            </Button>
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <StorefrontMockup />
        </div>

        <ul className="mt-16 flex flex-wrap justify-center gap-3 sm:mt-24">
          {['Plans from $25 / month', 'Commission-based option', 'Android, iPhone & web'].map((t) => (
            <li key={t} className="flex items-center gap-2.5 rounded-full bg-white py-2 pr-5 pl-2 text-sm font-medium text-ink-800 shadow-sm ring-1 ring-ink-100 sm:text-base">
              <span className="grid size-6 place-items-center rounded-full bg-brand-500 text-white">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
