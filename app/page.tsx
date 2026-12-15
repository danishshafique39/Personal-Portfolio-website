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
import { personId, personSchema } from "@/lib/person-schema"
import { servicesList } from "@/lib/services"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "ProfessionalService", "@id": `${SITE_URL}/#service`, name: "Danish Shafique, Web and AI Development",
      provider: { "@id": personId }, areaServed: ["Worldwide", "United Kingdom", "United States", "Australia", "United Arab Emirates", "Saudi Arabia", "Qatar"],
      serviceType: servicesList.map((service) => service.name),
      url: SITE_URL, image: `${SITE_URL}${PERSON.photo}`,
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: servicesList.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.name, url: `${SITE_URL}/services/${service.slug}` } })) },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: PERSON.name, alternateName: ["Danish Shafique", "Danish Shafique Portfolio"], publisher: { "@id": personId }, inLanguage: "en-GB" },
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
