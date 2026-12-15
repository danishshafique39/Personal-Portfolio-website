import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import JsonLd from "@/components/json-ld"
import { caseStudies } from "@/lib/case-studies"
import { personSchema } from "@/lib/person-schema"
import { servicesList } from "@/lib/services"
import { PERSON, SITE_URL } from "@/lib/site"

const title = "About Muhammad Danish Shafique (Danish Shafique)"
const description = "Muhammad Danish Shafique, also known as Danish Shafique, is a freelance full-stack developer in Islamabad, Pakistan, building web apps and AI chatbots for businesses worldwide, including the UK, US, Australia and the Gulf."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", title, description, url: `${SITE_URL}/about`, firstName: "Muhammad Danish", lastName: "Shafique", images: [{ url: PERSON.photo, width: 800, height: 800, alt: "Muhammad Danish Shafique" }] },
  twitter: { card: "summary", title, description, images: [PERSON.photo] },
}

const facts = [
  ["Full name", "Muhammad Danish Shafique"],
  ["Also known as", "Danish Shafique, Muhammad Danish"],
  ["Work", "Freelance full-stack developer since April 2023"],
  ["Based in", "Islamabad, Pakistan. Works remotely with businesses worldwide, including the UK, US, Australia and the Gulf"],
  ["Main stack", "Next.js, React, Node.js, TypeScript, PostgreSQL, Prisma, Stripe"],
  ["Track record", "20+ projects delivered, 5.0 rating on Fiverr"],
  ["Education", "BS Computer Science, Capital University of Science & Technology (CUST), CGPA 3.72, Dean's Honor Roll"],
  ["Languages", "English, Urdu, Punjabi"],
]

const profiles = [
  { name: "LinkedIn", href: PERSON.linkedin },
  { name: "Fiverr", href: PERSON.fiverr },
  { name: "GitHub", href: PERSON.github },
]

export default function AboutPage() {
  const pageUrl = `${SITE_URL}/about`
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${pageUrl}#page`, url: pageUrl, name: title, description, inLanguage: "en-GB", mainEntity: { "@id": personSchema["@id"] }, primaryImageOfPage: { "@id": `${SITE_URL}/#photo` }, dateModified: "2026-12-16" },
      personSchema,
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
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
            <li aria-current="page" className="text-slate-800 dark:text-slate-200">About</li>
          </ol>
        </nav>

        <header className="grid items-center gap-8 md:grid-cols-[220px_1fr]">
          <div className="relative mx-auto h-52 w-52 overflow-hidden rounded-full border-4 border-emerald-500/40 md:mx-0">
            <Image src={PERSON.photo} alt="Muhammad Danish Shafique, freelance full-stack developer" fill priority sizes="208px" className="object-cover" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">About</p>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Muhammad Danish Shafique</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              I&apos;m Muhammad Danish Shafique, and I usually go by Danish. I&apos;m a freelance full-stack developer in Islamabad, and I build web apps, AI chatbots and websites for businesses worldwide, including the UK, US, Australia and the Gulf.
            </p>
          </div>
        </header>

        <section className="py-10 space-y-4 leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">What I do</h2>
          <p>I started freelancing in April 2023 while studying computer science at CUST. Since then I&apos;ve delivered more than 20 projects, from business websites to a full creator affiliate platform with Stripe payments.</p>
          <p>Most of my work is in Next.js, React, Node.js and TypeScript, with PostgreSQL and Prisma for data. I handle a project from the first call to launch, and I keep working with several clients after their site goes live.</p>
          <p>I work in my clients&apos; business hours, so UK clients get replies during their day, not mine.</p>
        </section>

        <section aria-labelledby="facts" className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
          <h2 id="facts" className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Quick facts</h2>
          <dl className="grid gap-4 sm:grid-cols-[180px_1fr]">
            {facts.map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="font-semibold text-slate-900 dark:text-white">{term}</dt>
                <dd className="text-slate-700 dark:text-slate-300">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="py-10">
          <h2 className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Services</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {servicesList.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} className="text-emerald-800 underline-offset-4 hover:underline dark:text-emerald-400">{service.name}</Link></li>)}
          </ul>
        </section>

        <section className="pb-10">
          <h2 className="mb-5 text-2xl font-bold text-slate-950 dark:text-white">Client work</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {caseStudies.map((study) => <li key={study.slug}><Link href={`/work/${study.slug}`} className="text-emerald-800 underline-offset-4 hover:underline dark:text-emerald-400">{study.title}</Link></li>)}
          </ul>
        </section>

        <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 className="mb-4 text-xl font-bold text-slate-950 dark:text-white">Find me online</h2>
          <ul className="flex flex-wrap gap-4">
            {profiles.map((profile) => <li key={profile.name}><a href={profile.href} target="_blank" rel="me noopener" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-800 hover:border-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-500">{profile.name}</a></li>)}
            <li><a href="/muhammad-danish-shafique-resume.pdf" className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-600">Resume (PDF)</a></li>
          </ul>
        </section>
      </article>
    </main>
  )
}
