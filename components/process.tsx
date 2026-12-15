import { Reveal, RevealItem } from "@/components/reveal"

const steps = [
  { title: "Short call", text: "We talk through what you need and what a good result looks like." },
  { title: "Fixed-price quote", text: "You get a written scope and a fixed price before I start." },
  { title: "Weekly demos", text: "You see working progress every week, not just at the end." },
  { title: "Launch and support", text: "I handle launch and stay on for fixes and updates afterwards." },
]

export default function Process() {
  return <section id="process" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">How I work</h2></Reveal><Reveal stagger={0.08} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step) => <RevealItem key={step.title} className="h-full"><article className="h-full p-6 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/50"><h3 className="text-lg font-bold text-white">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{step.text}</p></article></RevealItem>)}</Reveal></div></section>
}
