'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"
import { Reveal } from "@/components/reveal"

const timelineItems = [
  { type: "work", title: "Android Developer Intern", subtitle: "Quix Technologies Pvt Ltd", period: "August 2025 – September 2025", description: "Completed a seven-week on-site internship building Android app features with Kotlin and Firebase, and worked with a development team.", highlights: ["Kotlin", "Android Studio", "Firebase"] },
  { type: "work", title: "Freelance Full-Stack Developer", subtitle: "Self-employed · Fiverr and direct clients", period: "April 2023 – Present", description: "20+ projects for businesses worldwide, including the UK, US, Australia and the Gulf, including Pluggz, Blackstone UK Properties, Grace & Goodwill and HealOra. Web apps, Stripe platforms, AI chatbots and workflow automations.", highlights: ["20+ projects", "Web apps", "AI automation"] },
  { type: "education", title: "BS Computer Science, Capital University of Science & Technology (CUST)", subtitle: "Islamabad, Pakistan", period: "September 2022 – July 2026", description: "CGPA 3.72 / 4.00, Dean's Honor Roll.", highlights: ["Computer Science", "Dean's Honor Roll"] },
]

export default function Experience() {
  return <section id="experience" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Experience</h2></Reveal><div className="grid gap-6 md:grid-cols-2">{timelineItems.map((item) => <Reveal key={item.title}><Card className="h-full border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md"><CardHeader><div className="flex items-start gap-3">{item.type === "work" ? <Briefcase aria-hidden="true" className="mt-1 h-5 w-5 text-emerald-500" /> : <GraduationCap aria-hidden="true" className="mt-1 h-5 w-5 text-teal-500" />}<div><CardTitle className="text-lg text-slate-900 dark:text-white">{item.title}</CardTitle><CardDescription className="mt-1 text-emerald-500">{item.subtitle}</CardDescription></div></div><p className="text-xs font-semibold text-slate-500">{item.period}</p></CardHeader><CardContent className="space-y-4"><p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p><div className="flex flex-wrap gap-2">{item.highlights.map((highlight) => <Badge key={highlight} variant="secondary">{highlight}</Badge>)}</div></CardContent></Card></Reveal>)}</div><Reveal className="mx-auto mt-10 max-w-4xl rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-5 py-4 text-center"><h3 className="sr-only">Current availability</h3><p className="font-semibold text-emerald-400">Taking on new client projects · Remote · UK, EU and US business hours</p></Reveal></div></section>
}
