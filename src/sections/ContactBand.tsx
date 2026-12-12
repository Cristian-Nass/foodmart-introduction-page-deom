import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button, Container, Reveal } from '../components/ui'

export function ContactBand() {
  return (
    <Container>
      <Reveal className="relative overflow-hidden rounded-3xl bg-[#2c4f19] px-8 py-12 sm:px-14 sm:py-14">
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-5">
            <span className="hidden size-14 shrink-0 place-items-center rounded-2xl bg-accent-500 text-white sm:grid">
              <MessageCircle className="size-6" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-wider text-accent-200 uppercase">Get in touch</p>
              <p className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Want to hear more?</p>
              <p className="mt-2 text-[#c9d8bf]">We'll show you how FoodMart can work for your restaurant.</p>
            </div>
          </div>
          <Button href="#contact" className="shrink-0">
            Contact us
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </Reveal>
    </Container>
  )
}
