import { Reveal } from "@/components/reveal"
import { faqs } from "@/lib/faqs"

export default function FAQ() {
  return <section id="faq" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container max-w-4xl px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">FAQ</h2></Reveal><div className="space-y-3">{faqs.map(({ question, answer }) => <details key={question} className="group rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/40 p-5"><summary className="cursor-pointer list-none pr-8 font-semibold text-slate-900 dark:text-white marker:hidden focus-visible:outline-emerald-500">{question}</summary><p className="pt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{answer}</p></details>)}</div></div></section>
}
