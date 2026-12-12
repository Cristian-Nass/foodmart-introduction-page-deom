import {
  Blocks,
  FileText,
  Images,
  Landmark,
  Languages,
  LayoutDashboard,
  Mail,
  MessageSquareText,
  MonitorSmartphone,
  Printer,
  Smartphone,
  TicketPercent,
} from 'lucide-react'
import { Container, Reveal, SectionHeading } from '../components/ui'

const features = [
  { icon: LayoutDashboard, title: 'Admin panel', text: 'Manage products, customers and incoming orders from one dashboard.' },
  { icon: Smartphone, title: 'Native mobile apps', text: 'Android and iPhone apps, published on Google Play and the App Store.' },
  { icon: MonitorSmartphone, title: 'Responsive website & PWA', text: "A fast web shop that installs like an app, for guests who don't want to download one." },
  { icon: TicketPercent, title: 'Discount manager', text: 'Create offers with start and expiry dates that apply automatically.' },
  { icon: Mail, title: 'Campaign manager', text: 'Send marketing emails and newsletters to your customer base.' },
  { icon: MessageSquareText, title: 'SMS notifications', text: 'Keep guests updated on their order by SMS as well as email.' },
  { icon: Landmark, title: 'Automatic payouts', text: 'Money goes straight to your bank account. Refunds take one click.' },
  { icon: FileText, title: 'PDF receipts', text: 'Generate a PDF from any receipt with a single click.' },
  { icon: Printer, title: 'Kitchen printing', text: 'New orders print automatically through a dedicated print server.' },
  { icon: Languages, title: 'Content & translations', text: 'Edit texts and translations yourself, without touching code.' },
  { icon: Images, title: 'Media editing', text: 'Upload and edit images, served quickly worldwide through a CDN.' },
  { icon: Blocks, title: 'Custom extensions', text: 'Need a custom design or feature? We can build it for you.' },
]

export function FeatureGrid() {
  return (
    <section className="bg-cream-100 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Packed with tools you'll actually use"
          description="From the first tap on the menu to the receipt in the kitchen, every step is covered."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 4) * 70}
              className="group rounded-2xl bg-white p-6 ring-1 ring-ink-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgb(13_15_20/0.18)] hover:ring-accent-200"
            >
              <Icon className="size-6 text-accent-500 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} />
              <h3 className="mt-5 font-semibold text-ink-950">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
