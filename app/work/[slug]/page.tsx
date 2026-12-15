import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import JsonLd from "@/components/json-ld"
import { caseStudies } from "@/lib/case-studies"
import { PERSON, SITE_URL } from "@/lib/site"

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((entry) => entry.slug === slug)
  if (!study) return {}
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, description: study.summary, images: [{ url: study.image, alt: `${study.name} website screenshot` }] },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = caseStudies.find((entry) => entry.slug === slug)
  if (!study) notFound()

  const personId = `${SITE_URL}/#person`
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", name: study.title, description: study.summary, url: study.live, creator: { "@id": personId }, dateCreated: study.year, keywords: study.stack },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
        { "@type": "ListItem", position: 3, name: study.name, item: `${SITE_URL}/work/${study.slug}` },
      ] },
    ],
  }

  const otherStudies = caseStudies.filter((entry) => entry.slug !== study.slug)

  return <main className="min-h-screen pt-28 pb-20"><JsonLd data={structuredData} /><article className="container max-w-5xl px-4 sm:px-6 lg:px-8 mx-auto"><nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:text-emerald-500">Home</Link></li><li aria-hidden="true">›</li><li><Link href="/#work" className="hover:text-emerald-500">Work</Link></li><li aria-hidden="true">›</li><li aria-current="page" className="text-slate-300">{study.name}</li></ol></nav><header className="mb-8"><p className="mb-3 text-sm font-semibold text-emerald-400">Client work · {study.year}</p><h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">{study.title}</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{study.summary}</p></header><div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-800"><Image src={study.image} alt={`${study.name} website screenshot`} fill priority sizes="(max-width: 1024px) 100vw, 960px" className="object-cover" /></div><section className="py-10"><h2 className="mb-5 text-2xl font-bold text-white">What I built</h2><div className="space-y-4 text-slate-300 leading-relaxed">{study.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section><ul aria-label="Technology and project details" className="flex flex-wrap gap-2">{study.stack.map((tag) => <li key={tag} className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-sm text-emerald-300">{tag}</li>)}</ul>{study.quote && <figure className="my-10 rounded-xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"><blockquote className="text-lg leading-relaxed text-slate-200">“{study.quote}”</blockquote><figcaption className="mt-4 text-sm font-semibold text-emerald-400">{study.by}</figcaption></figure>}<div className="my-10 flex flex-wrap gap-4"><a href={study.live} target="_blank" rel="noopener" className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white hover:bg-emerald-600">Visit live site</a><Link href="/#contact" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:border-emerald-500">Start a project</Link></div><nav aria-label="Other client projects" className="border-t border-slate-800 pt-8"><h2 className="mb-4 text-xl font-bold text-white">More client work</h2><ul className="flex flex-wrap gap-4">{otherStudies.map((entry) => <li key={entry.slug}><Link href={`/work/${entry.slug}`} className="text-emerald-400 underline-offset-4 hover:underline">{entry.name}</Link></li>)}</ul></nav></article></main>
}
