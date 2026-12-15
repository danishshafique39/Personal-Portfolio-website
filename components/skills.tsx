'use client'

import { Reveal, RevealItem } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  { title: "Frontend", skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", skills: ["Node.js", "Express", "PostgreSQL", "Prisma", "MongoDB", "REST APIs"] },
  { title: "Payments and integrations", skills: ["Stripe", "Firebase"] },
  { title: "AI and automation", skills: ["AI agents", "Chatbots", "Workflow automation", "Python", "TensorFlow"] },
  { title: "Mobile", skills: ["React Native", "Kotlin"] },
  { title: "Tools", skills: ["Git", "Docker", "Vercel", "Railway"] },
]

export default function Skills() {
  return <section id="skills" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12 md:mb-16"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Skills</h2></Reveal><Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{skillCategories.map(({ title, skills }) => <RevealItem key={title} className="h-full"><article className="h-full p-6 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/40 backdrop-blur-md"><h3 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">{title}</h3><ul className="flex flex-wrap gap-2">{skills.map((skill) => <li key={skill}><Badge variant="secondary" className="rounded-lg border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 text-xs font-semibold">{skill}</Badge></li>)}</ul></article></RevealItem>)}</Reveal></div></section>
}
