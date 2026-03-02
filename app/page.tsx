import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Platform } from "@/components/platform"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

function GoldStrip() {
  return (
    <section className="bg-primary px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-serif text-lg font-bold text-primary-foreground md:text-xl">
          Zero gaps. Zero limits.
        </p>
        <div className="flex items-center gap-8">
          {["50K+ Learners", "200+ Courses", "30+ Languages"].map((item) => (
            <span key={item} className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">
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
      <Hero />
      <GoldStrip />
      <Platform />
      <Features />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  )
}
