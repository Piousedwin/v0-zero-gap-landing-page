import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
        <h2 className="text-balance font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
          Ready to close the gap?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80">
          Join 50,000+ learners already transforming their education with ZeroGap.
          Start your free trial today — no credit card required.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 px-8 text-sm font-semibold">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 text-sm font-semibold"
          >
            Talk to Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
