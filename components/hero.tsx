import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="text-xs font-medium text-primary">Now enrolling for 2026</span>
        </div>

        <h1 className="text-balance font-serif text-5xl font-bold leading-[1.1] tracking-tight text-foreground md:text-7xl">
          Close the Gap Between{" "}
          <span className="text-primary">Potential</span> {"& "}
          <span className="text-primary">Achievement</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Personalised, adaptive learning that meets every student where they are
          and takes them where they need to go.
        </p>

        {/* Gold accent line */}
        <div className="mx-auto mt-8 h-0.5 w-16 bg-primary" />

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-sm font-semibold">
            Start Learning Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-muted px-8 text-sm font-semibold"
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: "50K+", label: "Active Learners" },
            { value: "200+", label: "Courses" },
            { value: "95%", label: "Completion Rate" },
            { value: "4.9", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-serif text-3xl font-bold text-primary md:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
