import { BarChart3, Globe2, Handshake, MousePointerClick, Puzzle, Wallet } from 'lucide-react'
import { Container, Reveal, SectionHeading } from '../components/ui'

const reasons = [
  {
    icon: MousePointerClick,
    title: 'Easy to use',
    text: 'A user-friendly website plus native Android and iPhone apps your guests will enjoy ordering from.',
  },
  {
    icon: Handshake,
    title: 'Real teamwork',
    text: "We're here to help, and we work with you to keep improving your results over time.",
  },
  {
    icon: Puzzle,
    title: 'Customizable',
    text: 'Need something new? Request a feature. We are always open to extending the platform.',
  },
  {
    icon: BarChart3,
    title: 'Transparent analytics',
    text: 'Clear numbers on how your business is doing, with full access to the data behind them.',
  },
  {
    icon: Wallet,
    title: 'Get more, pay less',
    text: 'You pay the same as elsewhere but get a high-end tech stack and many more features.',
  },
  {
    icon: Globe2,
    title: 'Multi-market',
    text: 'Built-in support for several markets and languages, so you can reach more customers.',
  },
]

export function WhyFoodmart() {
  return (
    <section id="features" className="scroll-mt-8 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why FoodMart"
          title="Everything a modern restaurant needs to sell online"
          description="One platform for your website, apps, payments and kitchen, made to be simple from day one."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink-200/70 ring-1 ring-ink-200/70 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 90} className="group relative bg-white p-8 transition-colors hover:bg-cream-50 sm:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-500 ring-1 ring-brand-100 transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink-950">{title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
