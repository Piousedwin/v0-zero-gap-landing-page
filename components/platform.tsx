import { Check } from "lucide-react"

const benefits = [
  "Personalised curriculum adapted in real time",
  "Progress dashboards for students and teachers",
  "Gamified milestones to boost engagement",
  "Seamless LMS and SIS integrations",
  "Offline mode for learning on the go",
  "Multi-language support across 30+ languages",
]

export function Platform() {
  return (
    <section id="platform" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* ID card showcase */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-[400px] w-full max-w-sm">
              {/* Gray card */}
              <div className="absolute top-0 left-0 h-[360px] w-[240px] rounded-2xl border border-border bg-secondary p-6 shadow-md">
                <div className="mx-auto mb-4 h-0.5 w-8 rounded-full bg-foreground/20" />
                <p className="font-serif text-base font-bold text-foreground">zerogap</p>
                <p className="text-[10px] font-medium text-muted-foreground">learning</p>
                <div className="mt-8 h-32 w-full rounded-lg bg-muted" />
                <p className="mt-6 font-serif text-xs font-bold uppercase tracking-wide text-foreground/70">Student Name</p>
                <p className="mt-1 text-[10px] text-muted-foreground">Edtech Employ</p>
              </div>

              {/* Gold card */}
              <div className="absolute top-8 right-0 h-[360px] w-[240px] rounded-2xl border-2 border-primary bg-primary p-6 shadow-lg">
                <div className="mx-auto mb-6 h-0.5 w-8 rounded-full bg-primary-foreground/30" />
                <p className="text-center font-serif text-6xl font-bold text-primary-foreground/80">Z</p>
                <div className="mt-8">
                  <p className="font-serif text-lg font-bold text-primary-foreground">zerogap</p>
                  <p className="ml-6 text-xs font-medium text-primary-foreground/60">learning</p>
                </div>
                <p className="mt-4 text-[10px] font-medium text-primary-foreground/50">
                  zerodaolearning@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              The Platform
            </span>
            <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
              Built for Modern Education
            </h2>
            <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              ZeroGap combines cutting-edge AI with intuitive design to deliver a learning
              experience that adapts, engages, and empowers.
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
