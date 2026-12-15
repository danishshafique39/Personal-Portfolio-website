import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import ClientWork from "@/components/client-work"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Process from "@/components/process"
import Experience from "@/components/experience"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ParticlesBackground from "@/components/particles"
import JsonLd from "@/components/json-ld"
import { faqs } from "@/lib/faqs"
import { PERSON, SITE_URL } from "@/lib/site"

const personId = `${SITE_URL}/#person`

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": personId, name: PERSON.name, alternateName: "Danish Shafique", url: SITE_URL,
      image: `${SITE_URL}/danish-photo.jpeg`, jobTitle: PERSON.jobTitle,
      description: "Freelance full-stack developer building web apps, Stripe platforms, AI chatbots and n8n automations for UK and international businesses.",
      email: `mailto:${PERSON.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Capital University of Science & Technology" },
      knowsAbout: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "AI chatbots", "AI agents", "n8n", "Workflow automation", "React Native"],
      knowsLanguage: ["English", "Urdu", "Punjabi"], sameAs: [PERSON.linkedin, PERSON.github, PERSON.fiverr],
    },
    {
      "@type": "ProfessionalService", "@id": `${SITE_URL}/#service`, name: "Danish Shafique, Web and AI Development",
      provider: { "@id": personId }, areaServed: ["United Kingdom", "United States", "United Arab Emirates", "Saudi Arabia", "Pakistan"],
      serviceType: ["Custom web application development", "Next.js development", "Stripe integration", "AI chatbot development", "n8n workflow automation", "Website rebuilds"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: PERSON.name, publisher: { "@id": personId }, inLanguage: "en-GB" },
    { "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ],
}

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <main className="min-h-screen relative">
        <ParticlesBackground />
        <Hero />
        <About />
        <Services />
        <ClientWork />
        <Projects />
        <Skills />
        <Process />
        <Experience />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
