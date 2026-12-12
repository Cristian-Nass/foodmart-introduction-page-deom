import { ArrowRight, Check, Minus, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Container, Reveal, SectionHeading } from '../components/ui'
import { cn } from '../lib/cn'

type Plan = {
  name: string
  description: string
  oldPrice: number
  price: number
  commission: number | null
  highlight?: boolean
  includes: string[]
  excludes?: string[]
  lead?: string
}

const plans: Plan[] = [
  {
    name: 'Basic',
    description: 'A clean presentation site to get you started.',
    oldPrice: 35,
    price: 25,
    commission: null,
    includes: ['Admin panel', 'Unlimited product media', 'User & customer management'],
    excludes: ['Online ordering'],
  },
  {
    name: 'Standard',
    description: 'A complete, standalone online ordering setup.',
    oldPrice: 79,
    price: 59,
    commission: 10,
    includes: [
      'Online ordering & payment terminal',
      'Kitchen printing',
      'Custom campaigns',
      'Delivery (based on your options)',
      'Payment gateway (fees apply)',
      'Newsletter panel',
      'SMS at no extra charge',
    ],
  },
  {
    name: 'Premium',
    description: 'Your restaurant in the app stores.',
    oldPrice: 149,
    price: 119,
    commission: 15,
    highlight: true,
    lead: 'Everything in Standard, plus',
    includes: ['Native Android & iPhone apps', 'Shared app, tailored to your restaurant', 'Your branding and menu in the app'],
  },
  {
    name: 'Premium Plus',
    description: 'Fully dedicated apps under your own name.',
    oldPrice: 189,
    price: 149,
    commission: 20,
    lead: 'Everything in Standard, plus',
    includes: ['Dedicated native Android & iPhone apps', 'Published under your own developer account', 'Your branding and menu in the app'],
  },
]

export function Pricing() {
  const [model, setModel] = useState<'fixed' | 'commission'>('fixed')

  return (
    <section id="pricing" className="scroll-mt-8 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans that grow with you"
          description="Pay a fixed monthly fee or a commission per order, whichever suits your business. No hidden costs."
        />

        <Reveal className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="Pricing model" className="inline-flex rounded-full bg-white p-1.5 shadow-sm ring-1 ring-ink-200">
            {(['fixed', 'commission'] as const).map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={model === m}
                onClick={() => setModel(m)}
                className={cn(
                  'rounded-full px-5 py-2.5 text-sm font-semibold transition-all',
                  model === m ? 'bg-ink-950 text-white shadow' : 'text-ink-500 hover:text-ink-900',
                )}
              >
                {m === 'fixed' ? 'Fixed monthly' : 'Commission per order'}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, i) => {
            const showCommission = model === 'commission' && plan.commission !== null
            return (
              <Reveal
                key={plan.name}
                delay={i * 80}
                className={cn(
                  'relative flex flex-col rounded-3xl p-7',
                  plan.highlight
                    ? 'bg-brand-500 text-white shadow-[0_30px_60px_-20px_rgb(38_131_79/0.5)] xl:-my-4 xl:py-11'
                    : 'bg-white ring-1 ring-ink-200',
                )}
              >
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-accent-500/30">
                    <Sparkles className="size-3.5" /> Most popular
                  </span>
                )}

                <h3 className={cn('font-display text-xl font-semibold', plan.highlight ? 'text-white' : 'text-ink-950')}>{plan.name}</h3>
                <p className={cn('mt-1.5 text-sm', plan.highlight ? 'text-brand-100' : 'text-ink-500')}>{plan.description}</p>

                <div className="mt-7 flex h-14 items-end gap-2">
                  {showCommission ? (
                    <>
                      <span className="font-display text-5xl font-bold tracking-tight">{plan.commission}%</span>
                      <span className={cn('pb-1.5 text-sm', plan.highlight ? 'text-brand-100' : 'text-ink-500')}>per order</span>
                    </>
                  ) : (
                    <>
                      <span className="font-display text-5xl font-bold tracking-tight">${plan.price}</span>
                      <span className={cn('pb-1.5 text-sm', plan.highlight ? 'text-brand-100' : 'text-ink-500')}>
                        / month
                        <span className="ml-2 line-through opacity-70">${plan.oldPrice}</span>
                      </span>
                    </>
                  )}
                </div>
                <p className={cn('mt-2 h-5 text-xs', plan.highlight ? 'text-brand-100' : 'text-ink-500')}>
                  {plan.commission === null
                    ? 'Fixed price, no commission'
                    : showCommission
                      ? `Or a fixed $${plan.price} / month`
                      : `Or ${plan.commission}% commission per order`}
                </p>

                <a
                  href="#contact"
                  className={cn(
                    'group mt-7 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-colors',
                    plan.highlight ? 'bg-accent-500 text-white hover:bg-accent-600' : 'bg-cream-100 text-ink-950 hover:bg-cream-200',
                  )}
                >
                  Choose {plan.name}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <div className={cn('mt-7 border-t pt-6', plan.highlight ? 'border-white/20' : 'border-ink-100')}>
                  {plan.lead && (
                    <p className={cn('mb-3 text-sm font-semibold', plan.highlight ? 'text-accent-100' : 'text-brand-600')}>{plan.lead}</p>
                  )}
                  <ul className="space-y-3 text-sm">
                    {plan.includes.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check className={cn('mt-0.5 size-4 shrink-0', plan.highlight ? 'text-white' : 'text-brand-500')} strokeWidth={2.5} />
                        <span className={plan.highlight ? 'text-white' : 'text-ink-700'}>{f}</span>
                      </li>
                    ))}
                    {plan.excludes?.map((f) => (
                      <li key={f} className="flex gap-3 text-ink-400">
                        <Minus className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
                        <span className="line-through">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-ink-500">
          Prices exclude VAT. Not sure which plan fits?{' '}
          <a href="#contact" className="font-semibold text-brand-600 underline-offset-4 hover:underline">
            Talk to us
          </a>
          .
        </p>
      </Container>
    </section>
  )
}
