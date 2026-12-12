import { Bike, ConciergeBell, CreditCard, Flame, Lock, MessageSquareText, Printer, ShoppingBag, Smartphone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../lib/cn'

const categories = [
  { emoji: '🍹', label: 'Drinks' },
  { emoji: '🍰', label: 'Desserts' },
  { emoji: '🥗', label: 'Sides' },
  { emoji: '🍕', label: 'Mains' },
  { emoji: '🍔', label: 'Menu' },
]

const steps: { icon: LucideIcon; label: string }[] = [
  { icon: Smartphone, label: 'Order' },
  { icon: Flame, label: 'Cook' },
  { icon: Bike, label: 'Deliver' },
  { icon: ConciergeBell, label: 'Enjoy' },
]

function Brand() {
  return (
    <span className="flex items-center gap-1.5">
      <span className="size-4 rounded-full bg-accent-500" />
      <span className="text-[0.7rem] font-bold sm:text-sm">Bella Pizza</span>
    </span>
  )
}

function Category({ emoji, label, small }: { emoji: string; label: string; small?: boolean }) {
  return (
    <span className={cn('flex flex-col items-center rounded-xl bg-cream-100', small ? 'px-1 pt-2.5 pb-2' : 'px-1 pt-3 pb-2.5 sm:pt-5 sm:pb-4')}>
      <span className={cn('leading-none', small ? 'text-[1.7rem]' : 'text-2xl sm:text-4xl')}>{emoji}</span>
      <span className={cn('mt-2 font-medium', small ? 'text-[0.5rem]' : 'text-[0.5rem] sm:text-xs')}>{label}</span>
    </span>
  )
}

function Steps({ small }: { small?: boolean }) {
  return (
    <div className="text-center">
      <p className={cn('tracking-[0.25em] text-brand-600 uppercase', small ? 'text-[0.5rem]' : 'text-[0.5rem] sm:text-xs')}>How it works</p>
      <p className={cn('mt-2 leading-tight font-extrabold text-balance', small ? 'text-[0.95rem]' : 'text-base sm:text-3xl')}>
        We deliver your food in 4 steps
      </p>
      <div className={cn('grid', small ? 'mt-4 grid-cols-2 gap-x-3 gap-y-4' : 'mt-5 grid-cols-4 gap-2 sm:mt-8')}>
        {steps.map(({ icon: Icon, label }) => (
          <span key={label} className="flex flex-col items-center">
            <Icon className={cn('text-brand-500', small ? 'size-4' : 'size-4 sm:size-7')} strokeWidth={1.6} />
            <span className={cn('mt-1.5 font-bold', small ? 'text-[0.65rem]' : 'text-[0.6rem] sm:text-sm')}>{label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Chip({ icon: Icon, title, text, tone, className }: { icon: LucideIcon; title: string; text: string; tone: 'accent' | 'brand'; className: string }) {
  return (
    <div className={cn('absolute z-10 w-[11.5rem] items-center gap-2.5 rounded-2xl bg-white p-2.5 text-ink-950 shadow-[0_12px_30px_-12px_rgb(13_15_20/0.35)] ring-1 ring-ink-100', className)}>
      <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-white', tone === 'accent' ? 'bg-accent-500' : 'bg-brand-500')}>
        <Icon className="size-3.5" />
      </span>
      <span>
        <span className="block text-[0.7rem] leading-tight font-bold">{title}</span>
        <span className="mt-0.5 block text-[0.6rem] leading-snug text-ink-500">{text}</span>
      </span>
    </div>
  )
}

/** Browser storefront + overlapping phone + floating notification chips. */
export function StorefrontMockup() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-5xl select-none sm:px-10 lg:px-16">
      {/* browser */}
      <div className="relative overflow-hidden rounded-2xl bg-cream-50 text-ink-950 shadow-[0_40px_100px_-30px_rgb(13_15_20/0.45)] ring-1 ring-ink-200">
        <div className="flex items-center gap-3 bg-ink-100 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-accent-400" />
            <span className="size-2.5 rounded-full bg-saffron-400" />
            <span className="size-2.5 rounded-full bg-brand-400" />
          </span>
          <span className="mx-auto flex h-5 w-1/2 max-w-xs items-center gap-1.5 rounded-md bg-white px-2">
            <Lock className="size-2.5 text-ink-400" />
            <span className="h-1.5 w-2/5 rounded-full bg-ink-200" />
          </span>
          <span className="w-10" />
        </div>

        <div className="flex items-center justify-between bg-white px-4 py-3 sm:px-8 sm:py-4">
          <Brand />
          <span className="hidden gap-5 sm:flex">
            <span className="h-1.5 w-12 rounded-full bg-ink-200" />
            <span className="h-1.5 w-10 rounded-full bg-ink-200" />
            <span className="h-1.5 w-14 rounded-full bg-ink-200" />
          </span>
          <ShoppingBag className="size-3.5 sm:size-4" />
        </div>

        <div className="px-4 pt-5 pb-7 sm:px-12 sm:pt-10 sm:pb-12 lg:pr-56">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
            {categories.map((c) => (
              <Category key={c.label} {...c} />
            ))}
          </div>
          <div className="mt-7 sm:mt-12">
            <Steps />
          </div>
        </div>
      </div>

      {/* phone */}
      <div className="absolute right-0 bottom-[-3rem] hidden origin-bottom-right scale-[0.72] rotate-3 sm:block lg:right-4 lg:scale-[0.85]">
        <div className="w-[17rem] rounded-[2.2rem] bg-ink-950 p-2 shadow-[0_30px_80px_-20px_rgb(13_15_20/0.6)]">
          <div className="relative h-[29rem] overflow-hidden rounded-[1.7rem] bg-cream-50 text-ink-950">
            <div className="flex items-center justify-between bg-white px-4 pt-4 pb-3">
              <Brand />
              <ShoppingBag className="size-3.5" />
            </div>
            <div className="px-3 pt-3">
              <div className="grid grid-cols-3 gap-1.5">
                {categories.slice(0, 3).map((c) => (
                  <Category key={c.label} {...c} small />
                ))}
              </div>
              <div className="mx-auto mt-1.5 grid w-2/3 grid-cols-2 gap-1.5">
                {categories.slice(3).map((c) => (
                  <Category key={c.label} {...c} small />
                ))}
              </div>
            </div>
            <div className="mt-5 px-4">
              <Steps small />
            </div>
          </div>
        </div>
      </div>

      {/* notifications */}
      <Chip icon={Printer} title="New order #1042" text="Printed in the kitchen" tone="accent" className="-top-6 left-2 flex -rotate-2 sm:-top-5 sm:left-0" />
      <Chip icon={CreditCard} title="Payment received" text="Apple Pay · 238 kr" tone="brand" className="-top-6 right-4 hidden rotate-2 sm:flex lg:right-10" />
      <Chip icon={MessageSquareText} title="Order is ready" text="SMS sent to the customer" tone="accent" className="-bottom-8 left-0 hidden -rotate-1 sm:flex lg:left-6" />
    </div>
  )
}
