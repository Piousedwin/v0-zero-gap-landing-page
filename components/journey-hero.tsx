"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const MILESTONES = [
  { label: "Learn", pct: 0.2, description: "Master the fundamentals" },
  { label: "Practice", pct: 0.4, description: "Build real projects" },
  { label: "Upskill", pct: 0.6, description: "Advance your expertise" },
  { label: "Review", pct: 0.8, description: "Validate your knowledge" },
]

const PATH_D = "M 80 300 C 250 100, 450 500, 650 250 C 850 0, 1050 450, 1220 200"

/* Character SVG — evolves by stage */
function CharacterSVG({ stage }: { stage: number }) {
  const colors = [
    { shirt: "#B5B0A8", pants: "#7A7770", hair: "#4A4A1A" },
    { shirt: "#C4A935", pants: "#7A7770", hair: "#4A4A1A" },
    { shirt: "#C4A935", pants: "#4A4A1A", hair: "#4A4A1A" },
    { shirt: "#2D2D2D", pants: "#2D2D2D", hair: "#4A4A1A" },
  ]
  const c = colors[stage] ?? colors[0]

  return (
    <svg width="48" height="64" viewBox="0 0 48 64" fill="none">
      <circle cx="24" cy="14" r="10" fill="#E8D5B7" />
      <path d="M14 12 C14 6, 34 6, 34 12" fill={c.hair} />
      <circle cx="20" cy="14" r="1.5" fill="#2D2D2D" />
      <circle cx="28" cy="14" r="1.5" fill="#2D2D2D" />
      <path
        d={stage >= 2 ? "M20 18 Q24 22 28 18" : "M21 18 Q24 20 27 18"}
        stroke="#2D2D2D" strokeWidth="1.2" fill="none" strokeLinecap="round"
      />
      <rect x="14" y="24" width="20" height="20" rx="4" fill={c.shirt} />
      {stage >= 3 && <polygon points="24,26 22,34 24,36 26,34" fill="#C4A935" />}
      {stage === 1 && <rect x="28" y="30" width="12" height="8" rx="2" fill="#2D2D2D" opacity="0.7" />}
      {stage >= 3 && <rect x="34" y="38" width="10" height="8" rx="2" fill="#C4A935" opacity="0.8" />}
      <rect x="16" y="44" width="6" height="16" rx="3" fill={c.pants} />
      <rect x="26" y="44" width="6" height="16" rx="3" fill={c.pants} />
      <rect x="14" y="58" width="10" height="4" rx="2" fill="#2D2D2D" />
      <rect x="24" y="58" width="10" height="4" rx="2" fill="#2D2D2D" />
    </svg>
  )
}

function getPointOnPath(pathEl: SVGPathElement | null, pct: number) {
  if (!pathEl) return { x: 80, y: 300 }
  const len = pathEl.getTotalLength()
  const pt = pathEl.getPointAtLength(len * pct)
  return { x: pt.x, y: pt.y }
}

/* Separate milestone component to keep hooks at top level */
function MilestoneNode({
  pos,
  milestone,
  scrollYProgress,
}: {
  pos: { x: number; y: number }
  milestone: { label: string; pct: number; description: string }
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"]
}) {
  const opacity = useTransform(
    scrollYProgress,
    [milestone.pct - 0.05, milestone.pct],
    [0, 1]
  )

  return (
    <motion.g style={{ opacity }}>
      <circle cx={pos.x} cy={pos.y} r="20" fill="#C4A935" opacity="0.12" />
      <circle cx={pos.x} cy={pos.y} r="8" fill="#C4A935" />
      <circle cx={pos.x} cy={pos.y} r="4" fill="#2D2D2D" />
      <text
        x={pos.x} y={pos.y - 28} textAnchor="middle"
        fontSize="14" fontWeight="700" fill="#C4A935"
      >
        {milestone.label}
      </text>
      <text
        x={pos.x} y={pos.y + 32} textAnchor="middle"
        fontSize="11" fill="#B5B0A8"
      >
        {milestone.description}
      </text>
    </motion.g>
  )
}

/* Animated gold path that draws in with scroll */
function AnimatedPath({
  d,
  pathLength,
  scrollYProgress,
}: {
  d: string
  pathLength: number
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"]
}) {
  const dashOffset = useTransform(scrollYProgress, [0, 1], [pathLength, 0])

  return (
    <motion.path
      d={d}
      stroke="#C4A935"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
      style={{
        strokeDasharray: pathLength,
        strokeDashoffset: dashOffset,
      }}
    />
  )
}

export function JourneyHero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [pathLength, setPathLength] = useState(0)
  const [charPos, setCharPos] = useState({ x: 80, y: 300 })
  const [charStage, setCharStage] = useState(0)
  const [milestonePositions, setMilestonePositions] = useState<{ x: number; y: number }[]>([])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1])

  useEffect(() => {
    if (!pathRef.current) return
    setPathLength(pathRef.current.getTotalLength())
    const positions = MILESTONES.map((m) => getPointOnPath(pathRef.current, m.pct))
    setMilestonePositions(positions)
  }, [])

  const updateChar = useCallback((v: number) => {
    const p = getPointOnPath(pathRef.current, v)
    setCharPos(p)
    if (v >= 0.7) setCharStage(3)
    else if (v >= 0.5) setCharStage(2)
    else if (v >= 0.25) setCharStage(1)
    else setCharStage(0)
  }, [])

  useMotionValueEvent(progress, "change", updateChar)

  return (
    <section ref={sectionRef} className="relative" style={{ height: "400vh" }}>
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        {/* Headline */}
        <div className="relative z-10 mb-8 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-5 py-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">Now enrolling for 2026</span>
            </div>
            <h1 className="text-balance font-serif text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl">
              From <span className="text-primary">Beginner</span> to{" "}
              <span className="text-primary">Employable</span> Developer
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Follow a structured roadmap, build real skills, and land your dream job. Scroll down to start the journey.
            </p>
          </motion.div>
        </div>

        {/* Journey SVG Canvas */}
        <div className="relative w-full max-w-[1300px] mx-auto px-4" style={{ height: 420 }}>
          <svg viewBox="0 0 1300 420" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Start label */}
            <text x="40" y="330" fontSize="13" fontWeight="500" fill="#B5B0A8">No Skills</text>
            <circle cx="80" cy="300" r="6" fill="#B5B0A8" />

            {/* Background dashed track */}
            <path d={PATH_D} stroke="#4A4A4A" strokeWidth="3" strokeDasharray="8 8" fill="none" opacity="0.25" />

            {/* Hidden reference path for measurements */}
            <path ref={pathRef} d={PATH_D} stroke="transparent" fill="none" />

            {/* Gold animated progress path */}
            {pathLength > 0 && (
              <AnimatedPath d={PATH_D} pathLength={pathLength} scrollYProgress={scrollYProgress} />
            )}

            {/* Milestone nodes */}
            {milestonePositions.map((pos, i) => (
              <MilestoneNode
                key={MILESTONES[i].label}
                pos={pos}
                milestone={MILESTONES[i]}
                scrollYProgress={scrollYProgress}
              />
            ))}

            {/* Destination — office building */}
            <g>
              <rect x="1200" y="160" width="60" height="60" rx="6" fill="#C4A935" opacity="0.15" />
              <rect x="1210" y="170" width="40" height="44" rx="3" fill="#C4A935" />
              <rect x="1216" y="178" width="8" height="8" rx="1" fill="#2D2D2D" />
              <rect x="1236" y="178" width="8" height="8" rx="1" fill="#2D2D2D" />
              <rect x="1216" y="192" width="8" height="8" rx="1" fill="#2D2D2D" />
              <rect x="1236" y="192" width="8" height="8" rx="1" fill="#2D2D2D" />
              <rect x="1224" y="202" width="12" height="12" rx="1" fill="#2D2D2D" />
              <text x="1230" y="245" textAnchor="middle" fontSize="14" fontWeight="700" fill="#C4A935">
                Employable
              </text>
            </g>
          </svg>

          {/* Character overlay */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              left: `${(charPos.x / 1300) * 100}%`,
              top: `${(charPos.y / 420) * 100}%`,
              x: "-50%",
              y: "-110%",
            }}
            animate={{ translateY: [0, -4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <CharacterSVG stage={charStage} />
          </motion.div>
        </div>

        {/* CTA — fades in near end of scroll */}
        <motion.div className="relative z-10 mt-8" style={{ opacity: ctaOpacity }}>
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-[#D4B94A] px-8 text-base font-semibold shadow-lg shadow-primary/20"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
