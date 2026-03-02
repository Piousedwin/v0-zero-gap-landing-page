import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Platform } from "@/components/platform"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Platform />
      <Features />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  )
}
