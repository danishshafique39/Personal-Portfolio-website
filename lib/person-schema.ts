import { PERSON, SITE_URL } from "@/lib/site"

export const personId = `${SITE_URL}/#person`

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: PERSON.name,
  alternateName: [...PERSON.alternateNames],
  givenName: "Muhammad Danish",
  familyName: "Shafique",
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}/about`,
  image: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#photo`,
    url: `${SITE_URL}${PERSON.photo}`,
    contentUrl: `${SITE_URL}${PERSON.photo}`,
    width: 800,
    height: 800,
    caption: "Muhammad Danish Shafique, freelance full-stack developer",
  },
  jobTitle: PERSON.jobTitle,
  description: "Muhammad Danish Shafique (Danish Shafique) is a freelance full-stack developer based in Islamabad, Pakistan. He builds Next.js web apps, AI chatbots, Stripe payment systems and business websites for businesses worldwide, including the UK, US, Australia and the Gulf.",
  email: `mailto:${PERSON.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  nationality: { "@type": "Country", name: "Pakistan" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Capital University of Science & Technology", url: "https://cust.edu.pk" },
  hasOccupation: {
    "@type": "Occupation",
    name: "Full-Stack Developer",
    occupationLocation: { "@type": "Country", name: "Pakistan" },
    skills: "Next.js, React, Node.js, TypeScript, PostgreSQL, Prisma, Stripe, AI chatbots, workflow automation",
  },
  knowsAbout: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "AI chatbots", "AI agents", "Workflow automation", "React Native", "Technical SEO"],
  knowsLanguage: ["English", "Urdu", "Punjabi"],
  sameAs: [PERSON.linkedin, PERSON.fiverr, PERSON.github],
}
