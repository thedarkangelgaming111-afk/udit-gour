"use client"

import { useEffect, useState, useRef } from "react"
import {
  Brain,
  Rocket,
  FileText,
  Users,
  TrendingUp,
  Cpu,
} from "lucide-react"

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.2) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])
  return inView
}

function useCountUp(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(eased * end))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [end, duration, start])

  return count
}

interface StatCardProps {
  icon: React.ElementType
  value: number
  suffix: string
  label: string
  sublabel: string
  delay: number
  inView: boolean
  accentGlow: string
}

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  sublabel,
  delay,
  inView,
  accentGlow,
}: StatCardProps) {
  const [visible, setVisible] = useState(false)
  const count = useCountUp(value, 2000, visible)

  useEffect(() => {
    if (!inView) return
    const timeout = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timeout)
  }, [inView, delay])

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-md transition-all duration-700 hover:border-primary/30 hover:bg-card/60 sm:rounded-2xl sm:p-6 lg:p-8 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {/* Hover glow */}
      <div
        className={`pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-100 ${accentGlow}`}
      />

      {/* Icon */}
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/15 bg-primary/[0.08] sm:mb-5 sm:h-12 sm:w-12 sm:rounded-xl">
        <Icon className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
      </div>

      {/* Animated number */}
      <div className="flex items-baseline gap-1">
        <span className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {count}
        </span>
        <span className="font-mono text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
          {suffix}
        </span>
      </div>

      {/* Labels */}
      <p className="mt-1.5 text-xs font-semibold text-foreground sm:mt-2 sm:text-sm">{label}</p>
      <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground sm:mt-1 sm:text-xs">
        {sublabel}
      </p>

      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-0 h-[2px] bg-primary/60 transition-all duration-1000 ease-out ${
          visible ? "w-full" : "w-0"
        }`}
        style={{ transitionDelay: `${delay + 600}ms` }}
      />
    </div>
  )
}

const stats = [
  {
    icon: Brain,
    value: 5,
    suffix: "+",
    label: "Years in AI & ML",
    sublabel: "Deep expertise in neural networks, NLP, and generative models",
    accentGlow: "bg-primary/30",
  },
  {
    icon: FileText,
    value: 10,
    suffix: "+",
    label: "Research Publications",
    sublabel: "Published work in machine learning and intelligent systems",
    accentGlow: "bg-emerald-500/20",
  },
  {
    icon: Rocket,
    value: 1,
    suffix: "",
    label: "Venture Founded",
    sublabel: "Quantavex - pioneering AI-powered enterprise solutions",
    accentGlow: "bg-sky-500/20",
  },
  {
    icon: Cpu,
    value: 5,
    suffix: "+",
    label: "AI Products Shipped",
    sublabel: "Production-grade systems serving real-world business needs",
    accentGlow: "bg-amber-500/20",
  },
  {
    icon: Users,
    value: 15,
    suffix: "+",
    label: "Team Members Led",
    sublabel: "Cross-functional teams of engineers, researchers, and analysts",
    accentGlow: "bg-rose-500/20",
  },
  {
    icon: TrendingUp,
    value: 50,
    suffix: "+",
    label: "Industry Partnerships",
    sublabel: "Collaborations across technology, finance, and healthcare sectors",
    accentGlow: "bg-violet-500/20",
  },
]

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, 0.1)

  const marqueeItems = [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Generative AI",
    "Predictive Analytics",
    "Neural Networks",
    "Reinforcement Learning",
    "AI Strategy",
    "Data Science",
  ]

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.03] blur-[100px] sm:h-[600px] sm:w-[800px] sm:blur-[150px]" />
      </div>

      {/* Top divider with scrolling marquee */}
      <div className="relative mb-12 overflow-hidden border-y border-border/30 bg-card/20 py-2.5 backdrop-blur-sm sm:mb-20 sm:py-3">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-6 sm:gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 text-[10px] tracking-widest text-muted-foreground/60 uppercase sm:gap-3 sm:text-xs"
            >
              <span className="h-1 w-1 rounded-full bg-primary/40" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
        {/* Section header */}
        <div
          className={`mb-10 flex flex-col gap-3 transition-all duration-700 sm:mb-16 sm:gap-4 md:flex-row md:items-end md:justify-between ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <span className="text-xs font-medium tracking-widest text-primary uppercase">
              By the Numbers
            </span>
            <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
              <span className="text-balance">Building at Scale</span>
            </h2>
          </div>
          <p className="max-w-md text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm md:text-base">
            A track record of research, innovation, and leadership across the AI
            ecosystem.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              sublabel={stat.sublabel}
              delay={i * 150}
              inView={inView}
              accentGlow={stat.accentGlow}
            />
          ))}
        </div>

        {/* Bottom signature line */}
        <div
          className={`mt-10 flex items-center justify-center gap-4 transition-all duration-700 delay-700 sm:mt-16 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border/50 to-transparent" />
          <span className="text-[10px] tracking-widest text-muted-foreground/50 uppercase sm:text-xs">
            Quantavex Founder
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
