import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-primary/5 px-8 py-16 text-center md:px-16">
        <h2 className="text-balance font-serif text-3xl font-bold text-foreground md:text-5xl">
          Ready to Close the Gap?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Join 50,000+ learners already transforming their education with ZeroGap.
          Start your free trial today — no credit card required.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-base">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-secondary hover:text-foreground px-8 text-base"
          >
            Talk to Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
