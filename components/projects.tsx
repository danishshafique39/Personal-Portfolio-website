'use client'

import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Award, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Reveal, RevealItem } from "@/components/reveal"

type Project = { title: string; description: string; image: string; tags: string[]; href: string; year: string; award?: string; alt: string }
const projects: Project[] = [
  { title: "SupplyPulse: multi-agent AI supply-chain system", description: "A multi-agent AI system that detects supply-chain disruptions, resolves conflicting data and recovers through a closed-loop pipeline.", image: "/supplypulse.png", tags: ["Node.js", "MongoDB", "React Native", "Multi-agent AI"], href: "https://github.com/danishshafique39", year: "2026", award: "Regional finalist, Google Antigravity Hackathon 2026", alt: "SupplyPulse multi-agent AI supply-chain dashboard" },
  { title: "SkillSphere", description: "An AI-based skill development platform with virtual classrooms, teaching assistants, skill modules and professional profiles.", image: "/skillsphere.png", tags: ["React", "Node.js", "MySQL", "REST APIs"], href: "https://skillsphere.com.pk", year: "2025–2026", alt: "SkillSphere learning platform interface" },
  { title: "Plant Disease Detection", description: "A computer vision project that classifies plant diseases from leaf images using a trained convolutional neural network.", image: "/plant-disease-detection.png", tags: ["Python", "TensorFlow", "Flask"], href: "https://github.com/danishshafique39/Plant-Disease-Detection-Using-Leaf-Images", year: "2025", alt: "Plant disease detection project interface" },
]

function ProjectCard({ project }: { project: Project }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const rotateX = useTransform(y, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7])
  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) / rect.width)
    y.set((event.clientY - rect.top - rect.height / 2) / rect.height)
  }
  return <RevealItem className="h-full"><motion.article onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0) }} style={reduceMotion ? {} : { rotateX, rotateY }} className="h-full overflow-hidden rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md"><div className="relative aspect-video"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /><span className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs text-slate-200">{project.year}</span></div><div className="p-6"><h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>{project.award && <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-emerald-400"><Award className="mt-0.5 h-4 w-4 shrink-0" />{project.award}</p>}<p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p><ul className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <li key={tag}><Badge variant="outline" className="border-emerald-500/20 text-emerald-500">{tag}</Badge></li>)}</ul><Link href={project.href} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-500">View project <ExternalLink aria-hidden="true" className="h-4 w-4" /></Link></div></motion.article></RevealItem>
}

export default function Projects() {
  return <section id="projects" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Other projects</h2></Reveal><Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</Reveal><p className="mt-8 text-center text-sm text-slate-400">More student and practice projects are on my <Link href="https://github.com/danishshafique39" target="_blank" rel="noopener" className="text-emerald-400 underline">GitHub</Link>.</p></div></section>
}
