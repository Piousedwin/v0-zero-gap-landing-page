import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20 text-center">
      {/* Subtle grid background with gold tint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #C4A935 1px, transparent 1px), linear-gradient(to bottom, #C4A935 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large gold accent glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-5 py-2">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-semibold text-primary">Now enrolling for 2026</span>
        </div>

        <h1 className="text-balance font-serif text-5xl font-bold leading-[1.1] tracking-tight text-foreground md:text-7xl lg:text-8xl">
          Close the Gap Between{" "}
          <span className="text-primary">Potential</span>
          <br />
          <span className="text-primary">{"& "}</span>Achievement
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          ZeroGap delivers personalised, adaptive learning that meets every student where they are
          — and takes them where they need to go.
        </p>

        {/* Gold accent line */}
        <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-primary" />

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-[#D4B94A] px-8 text-base font-semibold shadow-lg shadow-primary/20">
            Start Learning Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary px-8 text-base font-semibold"
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats with gold values */}
        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: "50K+", label: "Active Learners" },
            { value: "200+", label: "Courses" },
            { value: "95%", label: "Completion Rate" },
            { value: "4.9", label: "Average Rating" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-serif text-3xl font-bold text-primary md:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-sm text-muted-foreground">{stat.label}</span>
              {i < 3 && (
                <div className="mt-4 hidden h-px w-full bg-primary/20 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
