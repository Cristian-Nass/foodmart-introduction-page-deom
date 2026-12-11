import { Contact } from './sections/Contact'
import { ContactBand } from './sections/ContactBand'
import { FeatureGrid } from './sections/FeatureGrid'
import { Hero } from './sections/Hero'
import { MobileApp } from './sections/MobileApp'
import { Pricing } from './sections/Pricing'
import { TechStack } from './sections/TechStack'
import { WhyFoodmart } from './sections/WhyFoodmart'

export default function App() {
  return (
    <main>
      <Hero />
      <WhyFoodmart />
      <ContactBand />
      <TechStack />
      <FeatureGrid />
      <MobileApp />
      <Pricing />
      <Contact />
    </main>
  )
}
