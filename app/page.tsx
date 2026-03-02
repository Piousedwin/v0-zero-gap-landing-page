import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Platform } from "@/components/platform"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

function GoldBanner() {
  return (
    <section className="bg-primary px-6 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-serif text-2xl font-bold text-primary-foreground md:text-3xl">
            Zero gaps. Zero limits.
          </p>
          <p className="mt-1 text-base text-primary-foreground/70">
            Personalised learning for every student, every subject, every pace.
          </p>
        </div>
        <div className="flex items-center gap-6">
          {["50K+ Learners", "200+ Courses", "30+ Languages"].map((item) => (
            <span key={item} className="text-sm font-semibold text-primary-foreground/90">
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
