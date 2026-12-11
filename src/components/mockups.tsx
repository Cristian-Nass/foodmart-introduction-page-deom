import {
  Bell,
  ChefHat,
  Clock,
  Flame,
  Home,
  Leaf,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  User,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

/** A plate drawn with gradients, used as menu imagery. */
function Dish({ hue, className }: { hue: 'tomato' | 'herb' | 'saffron' | 'berry'; className?: string }) {
  const palettes = {
    tomato: ['#ff8a5c', '#e2421b', '#ffd2a8'],
    herb: ['#8fd694', '#2f9e5b', '#f5f1c5'],
    saffron: ['#ffd66b', '#f29a1f', '#fff1cf'],
    berry: ['#f59ab5', '#c2366a', '#ffe0ea'],
  }[hue]
  return (
    <div
      className={cn('relative overflow-hidden rounded-full shadow-inner', className)}
      style={{ background: `radial-gradient(circle at 50% 50%, #fff 0 54%, #f1ece6 55% 62%, #fff 63%)` }}
    >
      <div
        className="absolute inset-[22%] rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${palettes[2]} 0 18%, transparent 19%),
                       radial-gradient(circle at 65% 60%, ${palettes[0]} 0 22%, transparent 23%),
                       radial-gradient(circle at 40% 68%, ${palettes[1]} 0 14%, transparent 15%),
                       radial-gradient(circle at 50% 50%, ${palettes[1]}, ${palettes[0]})`,
        }}
      />
    </div>
  )
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative rounded-[2.6rem] bg-ink-950 p-2.5 shadow-[0_40px_80px_-24px_rgb(13_15_20/0.45)] ring-1 ring-black/40',
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-cream-50">
        <div className="absolute top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-ink-950" />
        {children}
      </div>
    </div>
  )
}

const menu = [
  { name: 'Margherita Napoletana', desc: 'San Marzano, fior di latte', price: 129, hue: 'tomato' as const, tag: 'Popular' },
  { name: 'Green Garden Bowl', desc: 'Avocado, edamame, herbs', price: 115, hue: 'herb' as const, tag: 'Vegan' },
  { name: 'Saffron Chicken', desc: 'Basmati, roasted almonds', price: 145, hue: 'saffron' as const },
]

/** The customer ordering app shown inside the hero phone. */
export function OrderingScreen() {
  return (
    <div className="flex h-full flex-col pt-10 text-ink-900 [&>*]:shrink-0">
      <div className="flex items-center justify-between px-5">
        <div>
          <p className="text-[10px] font-medium text-ink-400">Deliver to</p>
          <p className="flex items-center gap-1 text-xs font-semibold">
            <MapPin className="size-3 text-brand-500" /> Storgatan 12
          </p>
        </div>
        <div className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-ink-100">
          <Bell className="size-3.5" />
        </div>
      </div>

      <div className="mx-5 mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
        <p className="text-[10px] font-semibold tracking-wider text-brand-100 uppercase">Weekend offer</p>
        <p className="mt-1 font-display text-lg leading-tight font-bold">20% off every pizza</p>
        <p className="mt-1 text-[10px] text-brand-100">Valid until Sunday</p>
      </div>

      <div className="mx-5 mt-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11px] text-ink-400 ring-1 ring-ink-100">
        <Search className="size-3.5" /> Search the menu
      </div>

      <div className="mt-4 flex gap-1.5 px-5 text-[10px] font-semibold">
        <span className="rounded-full bg-ink-950 px-3 py-1.5 text-white">All</span>
        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-ink-100">Pizza</span>
        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-ink-100">Bowls</span>
        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-ink-100">Drinks</span>
      </div>

      <div className="mt-3 min-h-0 flex-1 !shrink space-y-2.5 overflow-hidden px-5 pb-2.5">
        {menu.map((item, i) => (
          <div key={item.name} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-ink-100">
            <Dish hue={item.hue} className="size-12 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-[11px] font-semibold">{item.name}</p>
                {item.tag && (
                  <span
                    className={cn(
                      'rounded px-1 py-px text-[8px] font-bold uppercase',
                      item.tag === 'Vegan' ? 'bg-herb-100 text-herb-600' : 'bg-brand-50 text-brand-600',
                    )}
                  >
                    {item.tag}
                  </span>
                )}
              </div>
              <p className="truncate text-[9px] text-ink-400">{item.desc}</p>
              <p className="mt-0.5 text-[11px] font-bold">{item.price} kr</p>
            </div>
            {i === 0 ? (
              <div className="flex items-center gap-1.5 rounded-full bg-cream-100 p-0.5 text-[10px] font-bold">
                <span className="grid size-5 place-items-center rounded-full bg-white"><Minus className="size-2.5" /></span>
                2
                <span className="grid size-5 place-items-center rounded-full bg-brand-500 text-white"><Plus className="size-2.5" /></span>
              </div>
            ) : (
              <span className="grid size-6 place-items-center rounded-full bg-ink-950 text-white"><Plus className="size-3" /></span>
            )}
          </div>
        ))}
      </div>

      <div className="mx-4 mb-3 flex items-center justify-between rounded-2xl bg-ink-950 px-4 py-3 text-white">
        <span className="flex items-center gap-2 text-[11px] font-semibold">
          <ShoppingBag className="size-3.5" /> 2 items
        </span>
        <span className="text-[11px] font-bold">Checkout · 258 kr</span>
      </div>

      <div className="flex justify-around border-t border-ink-100 bg-white pt-2 pb-4 text-ink-400">
        <Home className="size-4 text-brand-500" />
        <Search className="size-4" />
        <ShoppingBag className="size-4" />
        <User className="size-4" />
      </div>
    </div>
  )
}

/** Lock screen with stacked push notifications, used in the tech stack section. */
export function NotificationScreen() {
  const notes = [
    { title: 'Your order is on its way', body: 'Estimated arrival in 12 minutes.', time: 'now', icon: <Clock className="size-3.5" /> },
    { title: 'Flash sale: 2 for 1 burgers', body: 'Today only, from 17:00 to 19:00.', time: '5m', icon: <Flame className="size-3.5" /> },
    { title: 'New on the menu', body: 'Try the seasonal pumpkin risotto.', time: '1h', icon: <Leaf className="size-3.5" /> },
  ]
  return (
    <div
      className="flex h-full flex-col items-center px-3 pt-14"
      style={{ background: 'radial-gradient(120% 80% at 50% 0%, #ff8a5c 0%, #b73113 45%, #20242f 100%)' }}
    >
      <p className="text-xs font-medium text-white/70">Friday, 12 December</p>
      <p className="font-display text-6xl font-semibold text-white">18:42</p>
      <div className="mt-8 w-full space-y-2">
        {notes.map((n, i) => (
          <div
            key={n.title}
            className="rounded-2xl bg-white/85 p-3 shadow-lg backdrop-blur"
            style={{ opacity: 1 - i * 0.12, transform: `scale(${1 - i * 0.025})` }}
          >
            <div className="flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-md bg-brand-500 text-white">{n.icon}</span>
              <span className="text-[10px] font-semibold text-ink-700 uppercase">FoodMart</span>
              <span className="ml-auto text-[10px] text-ink-400">{n.time}</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-ink-950">{n.title}</p>
            <p className="text-[11px] text-ink-500">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Restaurant storefront in a browser window, used in the mobile app section. */
export function BrowserMockup({ className }: { className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgb(13_15_20/0.35)] ring-1 ring-ink-200', className)}>
      <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-100/60 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-ink-400">
          order.yourrestaurant.com
        </span>
      </div>
      <div className="grid grid-cols-5 gap-0">
        <div className="col-span-3 p-6">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-brand-500 text-white"><ChefHat className="size-4" /></span>
            <span className="font-display text-sm font-bold">Trattoria Sole</span>
          </div>
          <p className="mt-6 font-display text-2xl leading-tight font-bold text-ink-950">
            Fresh from our oven <br /> to your door.
          </p>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-ink-500">
            <span className="flex items-center gap-1"><Star className="size-3 fill-saffron-400 text-saffron-400" /> 4.9</span>
            <span className="flex items-center gap-1"><Clock className="size-3" /> 25–35 min</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {(['tomato', 'herb', 'saffron'] as const).map((hue) => (
              <div key={hue} className="rounded-xl bg-cream-100 p-2">
                <Dish hue={hue} className="aspect-square w-full" />
                <div className="mt-2 h-1.5 w-3/4 rounded bg-ink-200" />
                <div className="mt-1 h-1.5 w-1/2 rounded bg-ink-100" />
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2 border-l border-ink-100 bg-cream-50 p-5">
          <p className="text-xs font-semibold">Your order</p>
          <div className="mt-3 space-y-2.5">
            {[64, 48, 56].map((w, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="h-2 rounded bg-ink-200" style={{ width: `${w}%` }} />
                <div className="h-2 w-6 rounded bg-ink-200" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-1 rounded-lg bg-white p-1 text-[10px] font-semibold ring-1 ring-ink-100">
            <span className="flex-1 rounded-md bg-ink-950 py-1 text-center text-white">Delivery</span>
            <span className="flex-1 py-1 text-center text-ink-500">Pick-up</span>
          </div>
          <div className="mt-4 rounded-lg bg-brand-500 py-2 text-center text-[11px] font-semibold text-white">Pay 389 kr</div>
        </div>
      </div>
    </div>
  )
}
