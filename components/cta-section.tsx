import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-primary/30 bg-primary/10 px-8 py-16 text-center md:px-16">
        {/* Gold glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]" />
        {/* Gold accent bar at top */}
        <div className="absolute top-0 left-1/2 h-1 w-32 -translate-x-1/2 bg-primary" />

        <div className="relative z-10">
          <h2 className="text-balance font-serif text-3xl font-bold text-foreground md:text-5xl">
            Ready to <span className="text-primary">Close the Gap</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Join 50,000+ learners already transforming their education with ZeroGap.
            Start your free trial today — no credit card required.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-[#D4B94A] px-8 text-base font-semibold shadow-lg shadow-primary/20">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary px-8 text-base font-semibold"
            >
              Talk to Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
