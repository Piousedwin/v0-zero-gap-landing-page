import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "ZeroGap transformed the way our district approaches differentiated learning. Teachers finally have tools that keep pace with their students.",
    name: "Dr. Sarah Mitchell",
    role: "Superintendent, Lakewood School District",
    initials: "SM",
  },
  {
    quote:
      "The adaptive engine is remarkable. My grades jumped two letter levels in a single semester because the platform found exactly where my gaps were.",
    name: "Marcus Chen",
    role: "Computer Science Student, NYU",
    initials: "MC",
  },
  {
    quote:
      "We rolled ZeroGap out to 10,000 employees for upskilling. The analytics alone paid for the investment within the first quarter.",
    name: "Priya Kapoor",
    role: "VP of Learning, TechCorp Global",
    initials: "PK",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Trusted by learners and educators worldwide
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-8"
            >
              <div>
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {`"${t.quote}"`}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-serif text-xs font-bold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
