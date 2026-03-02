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
          {/* Visual — ID card showcase */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-[420px] w-full max-w-md">
              {/* Gray card (back) */}
              <div className="absolute top-0 left-0 h-[370px] w-[250px] rounded-2xl bg-[#B5B0A8] p-6 shadow-lg sm:left-4">
                <div className="mx-auto mb-4 h-0.5 w-8 rounded-full bg-foreground/20" />
                <p className="font-serif text-base font-bold text-[#2D2D2D]">zerogap</p>
                <p className="text-xs text-[#4A4A1A]">learning</p>
                <div className="mt-8 h-32 w-full rounded-lg bg-[#2D2D2D]/8" />
                <p className="mt-6 font-serif text-xs font-bold uppercase tracking-wide text-[#4A4A1A]">
                  Student Name
                </p>
                <p className="mt-1 text-[10px] text-[#2D2D2D]/50">Edtech Employ</p>
              </div>

              {/* Gold card (front) */}
              <div className="absolute top-8 right-0 h-[370px] w-[250px] rounded-2xl border border-primary/20 bg-primary p-6 shadow-xl sm:right-4">
                <div className="mx-auto mb-6 h-0.5 w-8 rounded-full bg-foreground/20" />
                <p className="text-center font-serif text-6xl font-bold text-[#4A4A1A]/70">Z</p>
                <div className="mt-8">
                  <p className="font-serif text-lg font-bold text-[#2D2D2D]">zerogap</p>
                  <p className="ml-8 text-xs text-[#2D2D2D]/60">learning</p>
                </div>
                <p className="mt-4 text-[10px] text-[#2D2D2D]/60">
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
              Built for modern education
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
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
