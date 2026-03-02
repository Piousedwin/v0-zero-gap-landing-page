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
    <section id="platform" className="relative px-6 py-24 md:py-32">
      {/* Full-width gold accent strip */}
      <div className="absolute top-0 left-0 h-1 w-full bg-primary/30" />
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Visual — ID card showcase */}
          <div className="relative flex items-center justify-center">
            {/* Gold glow behind cards */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[100px]" />
            <div className="relative h-[420px] w-full max-w-md">
              {/* Gray card (back) */}
              <div className="absolute top-0 left-0 h-[380px] w-[260px] rounded-2xl border border-primary/20 bg-[#B5B0A8] p-6 shadow-2xl sm:left-4">
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#2D2D2D]/30" />
                <p className="font-serif text-lg font-bold text-[#2D2D2D]">zerogap</p>
                <p className="text-xs font-medium text-[#4A4A1A]">learning</p>
                <div className="mt-8 h-36 w-full rounded-lg bg-[#2D2D2D]/10" />
                <p className="mt-6 font-serif text-sm font-bold uppercase tracking-wide text-[#4A4A1A]">
                  Student Name
                </p>
                <p className="mt-1 text-xs text-[#2D2D2D]/60">Edtech Employ</p>
              </div>

              {/* Gold card (front) — larger, more prominent */}
              <div className="absolute top-10 right-0 h-[380px] w-[260px] rounded-2xl border-2 border-primary bg-primary p-6 shadow-2xl shadow-primary/20 sm:right-4">
                <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-[#2D2D2D]/30" />
                <p className="text-center font-serif text-7xl font-bold text-[#4A4A1A]">Z</p>
                <div className="mt-8">
                  <p className="font-serif text-xl font-bold text-[#2D2D2D]">zerogap</p>
                  <p className="ml-8 text-sm font-medium text-[#2D2D2D]/70">learning</p>
                </div>
                <p className="mt-4 text-xs font-medium text-[#2D2D2D]/80">
                  zerodaolearning@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <span className="inline-block rounded-full bg-primary/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-primary">
              The Platform
            </span>
            <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-foreground md:text-5xl">
              Built for <span className="text-primary">Modern Education</span>
            </h2>
            <p className="mt-4 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              ZeroGap combines cutting-edge AI with intuitive design to deliver a learning
              experience that adapts, engages, and empowers.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-base text-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
