export type CaseStudy = {
  slug: string
  name: string
  title: string
  live: string
  image: string
  stack: string[]
  summary: string
  body: string[]
  year: string
  quote?: string
  by?: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "pluggz",
    name: "Pluggz",
    title: "Pluggz: creator affiliate platform for a UK client",
    live: "https://pluggzofficial.co.uk",
    image: "/work/pluggz.jpg",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
    summary: "Creators get their own storefronts, brands run campaigns, and every sale is tracked back to the creator with commission worked out automatically.",
    body: ["The client wanted creators, brands and shoppers in one place. I built the whole platform.", "That covered creator storefronts and product recommendations, separate dashboards for creators, brands and admins, affiliate tracking and commission calculations, Stripe payments, and product, video and campaign management.", "Before release we ran 245 automated regression checks."],
    year: "2026",
  },
  {
    slug: "blackstone-uk-properties",
    name: "Blackstone UK Properties",
    title: "Blackstone UK Properties: estate agency website in Bolton",
    live: "https://www.bsukproperties.com",
    image: "/work/blackstone-uk-properties.jpg",
    stack: ["Web development", "Property search", "Responsive design"],
    summary: "An estate agency site where buyers and renters search homes by area and bedrooms, with a stamp duty calculator and pages for landlords, sellers and halal mortgages.",
    body: ["Blackstone UK Properties is an estate agency in Bolton, Greater Manchester.", "Buyers and renters search homes by area and number of bedrooms, browse listings and save the ones they like. Sellers and landlords each get their own pages, including a guaranteed rent offer for landlords.", "There's a stamp duty calculator, a halal mortgages guide, and a refer-and-earn scheme. Their line is 'a more personal approach to property', so the design is warm and simple, with call and email buttons always in reach."],
    year: "2026",
  },
  {
    slug: "grace-and-goodwill",
    name: "Grace & Goodwill",
    title: "Grace & Goodwill: live-in care matching website",
    live: "https://graceandgoodwill.co.uk",
    image: "/work/grace-and-goodwill.jpg",
    stack: ["Web development", "Responsive design", "Content structure"],
    summary: "Families browse carer profiles with photos, intro videos, skills and availability, then choose the carer themselves.",
    body: ["Grace & Goodwill is a live-in care introductory agency in the UK.", "Every carer has a profile with photos, a short intro video, experience, languages, driving status and availability. Carers sign up through their own flow, and profiles only go live after onboarding and compliance checks.", "There are pages for specific situations like dementia, stroke recovery and respite care, plus pricing and funding information. I still look after the site."],
    year: "2026",
  },
  {
    slug: "healora",
    name: "HealOra",
    title: "HealOra: website for a UK software and R&D studio",
    live: "https://healora.org",
    image: "/work/healora.jpg",
    stack: ["Web development", "Responsive design"],
    summary: "A studio site that walks visitors through services, client work and process, with a cost estimator and a project enquiry form.",
    body: ["HealOra is a software and R&D studio in Bolton, Greater Manchester.", "I designed and built their website, including the services pages, the work section, a rough cost estimator and a project enquiry form."],
    year: "2026",
    quote: "Danish successfully designed and developed a modern, responsive, and user-friendly website that aligned perfectly with our vision. He communicated effectively, understood our requirements quickly, proposed practical solutions, and consistently delivered on time.",
    by: "Billal Khalid, Founder, HealOra",
  },
]
