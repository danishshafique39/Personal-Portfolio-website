import Link from "next/link"
import { Star, Quote } from "lucide-react"
import { Reveal, RevealItem } from "@/components/reveal"
import { PERSON } from "@/lib/site"

const reviews = [
  { name: "Billal Khalid", label: "Founder, HealOra · via LinkedIn", text: "Danish successfully designed and developed a modern, responsive, and user-friendly website that aligned perfectly with our vision. He communicated effectively, understood our requirements quickly, proposed practical solutions, and consistently delivered on time." },
  { name: "mehararbab202", label: "United Arab Emirates · Fiverr", text: "Danish truly exceeded my expectations! His professionalism and attention to detail made the presentation visually stunning. His politeness and communication skills made the entire experience wonderful. Highly recommended!" },
]

function Stars() { return <div aria-label="5 out of 5 stars" className="flex gap-0.5">{Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}</div> }

export default function Testimonials() {
  return <section id="testimonials" className="py-16 sm:py-20 md:py-24 bg-transparent border-t border-slate-200/30 dark:border-slate-800/30"><div className="container px-4 sm:px-6 lg:px-8 mx-auto"><Reveal className="text-center mb-12"><div className="mb-4 inline-flex items-center gap-2 text-emerald-500"><Quote aria-hidden="true" className="h-4 w-4" />Client reviews</div><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">What clients say</h2></Reveal><Reveal className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">{reviews.map((review) => <RevealItem key={review.name} className="h-full"><figure className="h-full rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/60 p-6 sm:p-8"><Stars /><blockquote className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">“{review.text}”</blockquote><figcaption className="mt-6 border-t border-slate-200/50 dark:border-slate-800/50 pt-4"><p className="font-bold text-slate-950 dark:text-white">{review.name}</p><p className="text-xs text-slate-500">{review.label}</p></figcaption></figure></RevealItem>)}</Reveal><div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"><Stars /><p className="font-semibold text-slate-200">5.0 rating on Fiverr across 20+ projects</p><Link href={PERSON.fiverr} target="_blank" rel="noopener" className="text-sm font-semibold text-emerald-400 underline">View Fiverr profile</Link></div></div></section>
}
