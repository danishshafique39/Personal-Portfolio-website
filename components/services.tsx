import { Code2, Bot, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Reveal, RevealItem } from "@/components/reveal"
import { servicesList } from "@/lib/services"

const services = [
  { title: "Web apps and platforms", description: "Marketplaces, dashboards, job boards and booking systems in Next.js and Node.js, with Stripe when you take payments.", icon: Code2 },
  { title: "AI chatbots and automation", description: "Chatbots that answer enquiries, and workflow automations that organise documents and move data between your tools.", icon: Bot },
  { title: "Website rebuilds", description: "Old site, no leads? I rebuild it so it loads fast, ranks, and makes it easy for people to contact you.", icon: RefreshCw },
]

export default function Services() {
  return <section id="services" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Services</h2></Reveal><Reveal stagger={0.1} className="grid gap-6 md:grid-cols-3">{services.map(({ title, description, icon: Icon }) => <RevealItem key={title} className="h-full"><article className="h-full p-6 sm:p-8 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/50 backdrop-blur-md"><Icon aria-hidden="true" className="h-6 w-6 text-emerald-500 mb-5" /><h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3><p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p></article></RevealItem>)}</Reveal><nav aria-label="Service pages" className="mt-10 text-center"><p className="mb-4 text-sm font-semibold text-slate-500 dark:text-slate-400">More detail on each service</p><ul className="flex flex-wrap justify-center gap-3">{servicesList.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} className="inline-block rounded-full border border-emerald-500/30 px-4 py-2 text-sm text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400">{service.name}</Link></li>)}</ul></nav></div></section>
}
