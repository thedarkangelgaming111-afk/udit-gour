"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "AI Portfolio Website",
    description:
      "A futuristic dark-themed personal portfolio built with Next.js and AI-powered design systems. Features glassmorphism UI, scroll animations, and responsive layouts.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    category: "AI",
    status: "Completed" as const,
    links: { live: "#", github: "#" },
  },
  {
    title: "Finance Analysis Tool",
    description:
      "An intelligent financial analytics platform leveraging machine learning for real-time market predictions, portfolio optimization, and risk assessment.",
    technologies: ["Python", "TensorFlow", "React", "PostgreSQL"],
    category: "Finance",
    status: "Completed" as const,
    links: { live: "#", github: "#" },
  },
  {
    title: "ExoraX E-commerce Concept",
    description:
      "A next-gen e-commerce platform concept powered by AI-driven product recommendations, dynamic pricing engines, and personalized shopping experiences.",
    technologies: ["Next.js", "Stripe", "AI SDK", "Supabase"],
    category: "Startup",
    status: "In Progress" as const,
    links: { live: "#" },
  },
  {
    title: "Research Work Dashboard",
    description:
      "A centralized research management dashboard for tracking papers, experiments, datasets, and collaboration across distributed AI research teams.",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    category: "Research",
    status: "Completed" as const,
    links: { github: "#" },
  },
]

const categoryColors: Record<string, string> = {
  AI: "border-primary/30 bg-primary/[0.06] text-primary",
  Finance: "border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-400",
  Research: "border-amber-400/30 bg-amber-400/[0.06] text-amber-400",
  Startup: "border-rose-400/30 bg-rose-400/[0.06] text-rose-400",
}

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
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

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[0]
  index: number
  inView: boolean
}) {
  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-700 hover:border-primary/20 hover:bg-card/60 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Card top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Header: category + status */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span
            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-medium sm:px-3 sm:py-1 sm:text-xs ${categoryColors[project.category] || categoryColors.AI}`}
          >
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-medium sm:text-xs ${
              project.status === "Completed"
                ? "text-emerald-400"
                : "text-amber-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === "Completed"
                  ? "bg-emerald-400"
                  : "animate-pulse bg-amber-400"
              }`}
            />
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2 font-mono text-base font-semibold text-foreground transition-colors duration-300 group-hover:text-primary sm:text-lg">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mb-5 flex-1 text-xs leading-relaxed text-muted-foreground sm:mb-6 sm:text-sm">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mb-5 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-secondary/60 px-2 py-0.5 text-[10px] text-muted-foreground transition-colors duration-300 group-hover:bg-secondary/80 group-hover:text-secondary-foreground sm:px-2.5 sm:py-1 sm:text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer links */}
        <div className="mt-auto flex items-center gap-3 border-t border-border/30 pt-4">
          {project.links.live && (
            <a
              href={project.links.live}
              className="inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/[0.06] px-3.5 py-2 text-[11px] font-medium text-primary transition-all duration-300 hover:bg-primary/[0.12] hover:shadow-[0_0_20px_rgba(0,200,200,0.08)] sm:text-xs"
            >
              <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              View Project
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/40 bg-secondary/30 px-3.5 py-2 text-[11px] font-medium text-muted-foreground transition-all duration-300 hover:border-border/60 hover:text-foreground sm:text-xs"
            >
              <Github className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              GitHub
            </a>
          )}
          <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground/40 transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Hover accent line at bottom */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </div>
  )
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, 0.05)

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative px-5 py-20 sm:px-6 sm:py-28 lg:py-32"
    >
      {/* Subtle divider glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div
          className={`mb-10 transition-all duration-700 sm:mb-16 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <span className="text-xs font-medium tracking-widest text-primary uppercase">
            Projects
          </span>
          <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="text-balance">Built to Solve. Designed to Scale.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
            A selection of projects spanning AI research, financial technology,
            and digital product innovation -- each driven by a commitment to
            real-world impact.
          </p>
        </div>

        {/* Project grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
