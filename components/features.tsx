import { Brain, BarChart3, Users, Zap, BookOpen, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Adaptive Learning Paths",
    description:
      "AI-powered engine continuously adjusts content difficulty and pacing based on each student's unique progress.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Instant visibility into performance metrics, knowledge gaps, and growth trajectories for instructors and learners.",
  },
  {
    icon: Users,
    title: "Collaborative Classrooms",
    description:
      "Group projects, peer reviews, and discussion boards foster community-driven learning at scale.",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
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
    title: "Enterprise Security",
    description:
      "SOC 2 certified with end-to-end encryption, SSO integration, and role-based access controls.",
  },
]

export function Features() {
  return (
    <section id="features" className="bg-card px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Features
          </span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to learn without limits
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            From adaptive coursework to collaborative tools, ZeroGap gives students and
            educators the full toolkit to close every learning gap.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-border bg-background p-8 transition-colors hover:border-primary/30"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
