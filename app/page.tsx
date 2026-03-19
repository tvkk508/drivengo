import { TransportPanel } from '@/components/transport-panel'
import { CarsForSale } from '@/components/sections/cars-for-sale'
import { Trust } from '@/components/sections/trust'
import { Geography } from '@/components/sections/geography'
import { VehicleShowcase } from '@/components/sections/vehicle-showcase'
import { Process } from '@/components/sections/process'
import { Cases } from '@/components/sections/cases'
import { Reviews } from '@/components/sections/reviews'
import { FAQ } from '@/components/sections/faq'
import { ContactForm } from '@/components/sections/contact-form'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#F8FAFC]">
      <TransportPanel />
      <CarsForSale />
      <Trust />
      <Geography />
      <VehicleShowcase />
      <Process />
      <Cases />
      <Reviews />
      <FAQ />
      <ContactForm />
      <Footer />
    </main>
  )
}
