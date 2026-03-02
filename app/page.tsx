import { Navbar } from "@/components/navbar"
import { JourneyHero } from "@/components/journey-hero"
import { Platform } from "@/components/platform"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

function GoldBanner() {
  return (
    <section className="bg-primary px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-serif text-xl font-bold text-primary-foreground md:text-2xl">
          Zero gaps. Zero limits.
        </p>
        <div className="flex items-center gap-6">
          {["50K+ Learners", "200+ Courses", "30+ Languages"].map((item) => (
            <span key={item} className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <JourneyHero />
      <GoldBanner />
      <Platform />
      <Features />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  )
}
