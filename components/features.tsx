import { Brain, BarChart3, Users, Zap, BookOpen, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Adaptive Learning Paths",
    description:
      "Our AI-powered engine continuously adjusts content difficulty and pacing based on each student's unique progress.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Instructors and learners get instant visibility into performance metrics, knowledge gaps, and growth trajectories.",
  },
  {
    icon: Users,
    title: "Collaborative Classrooms",
    description:
      "Built-in group projects, peer reviews, and discussion boards foster community-driven learning at scale.",
  },
  {
    icon: Zap,
    title: "Instant Feedback Loops",
    description:
      "Automated grading and contextual hints keep learners moving forward without waiting for manual reviews.",
  },
  {
    icon: BookOpen,
    title: "Rich Content Library",
    description:
      "Over 200 expert-authored courses spanning STEM, humanities, business, and creative arts.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    description:
      "SOC 2 certified with end-to-end encryption, SSO integration, and role-based access controls.",
  },
]

export function Features() {
  return (
    <section id="features" className="relative px-6 py-24 md:py-32">
      {/* Gold decorative line */}
      <div className="mx-auto mb-16 h-px w-32 bg-primary/40" />
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </span>
          <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-foreground md:text-5xl">
            Everything You Need to{" "}
            <span className="text-primary">Learn Without Limits</span>
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            From adaptive coursework to collaborative tools, ZeroGap gives students and
            educators the full toolkit to close every learning gap.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Gold top accent bar */}
              <div className="absolute top-0 left-0 h-1 w-full bg-primary/0 transition-all group-hover:bg-primary" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-card-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
