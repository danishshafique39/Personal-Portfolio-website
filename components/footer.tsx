import { Github, Linkedin } from "lucide-react"
import Link from "next/link"
import { caseStudies } from "@/lib/case-studies"
import { servicesList } from "@/lib/services"
import { PERSON } from "@/lib/site"

export default function Footer() {
  return <footer className="py-8 sm:py-10 bg-slate-900 border-t border-slate-800 text-slate-400"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><nav aria-label="Client work" className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">{caseStudies.map((study) => <Link key={study.slug} href={`/work/${study.slug}`} className="hover:text-emerald-400">{study.name}</Link>)}<Link href="/about" className="hover:text-emerald-400">About</Link><Link href={PERSON.fiverr} target="_blank" rel="me noopener" className="hover:text-emerald-400">Fiverr</Link></nav><nav aria-label="Services" className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">{servicesList.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="hover:text-emerald-400">{service.name}</Link>)}</nav><div className="flex flex-col gap-4 sm:gap-6 md:flex-row justify-between items-center"><p className="text-xs sm:text-sm text-center md:text-left">© 2026 Muhammad Danish Shafique. All rights reserved.</p><div className="flex gap-6"><Link href={PERSON.github} target="_blank" rel="me noopener" aria-label="GitHub" className="hover:text-emerald-400 transition-colors"><Github className="h-5 w-5" /></Link><Link href={PERSON.linkedin} target="_blank" rel="me noopener" aria-label="LinkedIn" className="hover:text-emerald-400 transition-colors"><Linkedin className="h-5 w-5" /></Link></div></div></div></footer>
}
