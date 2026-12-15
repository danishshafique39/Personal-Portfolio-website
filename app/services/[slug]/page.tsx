import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import JsonLd from "@/components/json-ld"
import { caseStudies } from "@/lib/case-studies"
import { personId } from "@/lib/person-schema"
import { servicesList } from "@/lib/services"
import { PERSON, SITE_URL } from "@/lib/site"

export function generateStaticParams() {
  return servicesList.map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = servicesList.find((entry) => entry.slug === slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.description, url: `${SITE_URL}/services/${service.slug}` },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = servicesList.find((entry) => entry.slug === slug)
  if (!service) notFound()

  const pageUrl = `${SITE_URL}/services/${service.slug}`
  const related = caseStudies.filter((study) => service.work.includes(study.slug))
  const otherServices = servicesList.filter((entry) => entry.slug !== service.slug)

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${pageUrl}#service`, name: service.name, serviceType: service.name, description: service.description, url: pageUrl,
        provider: { "@id": personId },
        areaServed: ["Worldwide", "United Kingdom", "United States", "Australia", "United Arab Emirates", "Saudi Arabia", "Qatar"],
        hasOfferCatalog: { "@type": "OfferCatalog", name: service.name, itemListElement: service.includes.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item } })) },
      },
      { "@type": "FAQPage", mainEntity: service.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/#services` },
        { "@type": "ListItem", position: 3, name: service.name, item: pageUrl },
      ] },
    ],
  }

  return (
    <main className="min-h-screen bg-background pt-28 pb-20 text-foreground">
      <JsonLd data={structuredData} />
      <article className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/#services" className="hover:text-emerald-700 dark:hover:text-emerald-400">Services</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-slate-800 dark:text-slate-200">{service.name}</li>
          </ol>
        </nav>

        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">Service by Muhammad Danish Shafique</p>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">{service.h1}</h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {service.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>

        <section className="mb-12 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
          <h2 className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">What this covers</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />{item}</li>)}
          </ul>
        </section>

        {related.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Recent client projects</h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {related.map((study) => (
                <li key={study.slug}>
                  <Link href={`/work/${study.slug}`} className="group block overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="relative aspect-video"><Image src={study.image} alt={`${study.name} website screenshot`} fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                    <div className="p-5"><h3 className="font-bold text-slate-950 dark:text-white">{study.name}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{study.summary}</p></div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Questions</h2>
          <div className="space-y-3">
            {service.faqs.map(({ question, answer }) => (
              <details key={question} className="rounded-lg border border-slate-200 p-5 dark:border-slate-800">
                <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{question}</summary>
                <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-xl bg-slate-900 p-6 text-slate-200 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-emerald-500/50"><Image src={PERSON.photo} alt="Muhammad Danish Shafique" fill sizes="80px" className="object-cover" /></div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white">Talk to Danish about your project</h2>
              <p className="mt-1 text-sm text-slate-400">Short call, written scope, fixed price before any work starts.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#contact" className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400">Start a project</Link>
              <a href={PERSON.fiverr} target="_blank" rel="me noopener" className="rounded-lg border border-slate-600 px-5 py-3 font-semibold hover:border-emerald-500">Hire on Fiverr</a>
            </div>
          </div>
        </section>

        <nav aria-label="Other services" className="border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 className="mb-4 text-xl font-bold text-slate-950 dark:text-white">Other services</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {otherServices.map((entry) => <li key={entry.slug}><Link href={`/services/${entry.slug}`} className="text-emerald-800 underline-offset-4 hover:underline dark:text-emerald-400">{entry.name}</Link></li>)}
          </ul>
        </nav>
      </article>
    </main>
  )
}
