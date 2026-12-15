export type Service = {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  intro: string[]
  includes: string[]
  work: string[]
  faqs: { question: string; answer: string }[]
}

export const servicesList: Service[] = [
  {
    slug: "nextjs-developer",
    name: "Next.js development",
    title: "Freelance Next.js Developer for Clients Worldwide",
    description: "Hire Danish Shafique, a freelance Next.js and React developer. Fast, search-friendly websites and web apps for businesses worldwide, including the UK, US, Australia and the Gulf.",
    h1: "Freelance Next.js developer",
    intro: [
      "Most of what I build runs on Next.js. It gives you pages that load quickly, show up properly in Google, and can grow into a full app later without starting again.",
      "I work with React, TypeScript and Tailwind CSS on the front end, and Node.js, PostgreSQL and Prisma behind it. You get one person who handles the whole thing, from the first page to the database.",
    ],
    includes: [
      "New Next.js websites and web apps built from your brief or design",
      "Moving an older React or WordPress site over to Next.js",
      "Technical SEO set up from day one: metadata, sitemap, structured data",
      "Speed fixes for slow Next.js sites",
      "Deployment, domain setup and handover",
    ],
    work: ["pluggz", "healora", "blackstone-uk-properties"],
    faqs: [
      { question: "Why Next.js instead of WordPress?", answer: "Next.js sites are usually faster and need less ongoing plugin maintenance. If you only need a simple blog and want to edit everything yourself, WordPress can still be the better fit, and I will tell you that." },
      { question: "Can you work from a Figma design?", answer: "Yes. Send the Figma file and I will build it to match, including the mobile layouts." },
    ],
  },
  {
    slug: "web-app-development",
    name: "Web app development",
    title: "Custom Web App Development: Dashboards, Portals and Platforms",
    description: "Custom web apps built by Danish Shafique: client portals, dashboards, marketplaces and booking systems in Next.js, Node.js and PostgreSQL.",
    h1: "Custom web app development",
    intro: [
      "If a spreadsheet or an off-the-shelf tool no longer fits how your business works, a custom web app usually does. I build the logins, dashboards, admin panels and databases behind it.",
      "Recent work includes Pluggz, a creator affiliate platform with Stripe payments and commission tracking for a UK client.",
    ],
    includes: [
      "Client and staff portals with user accounts and roles",
      "Admin dashboards and reporting",
      "Marketplaces, directories and job boards",
      "Booking and enquiry systems",
      "APIs and integrations with the tools you already use",
    ],
    work: ["pluggz", "grace-and-goodwill"],
    faqs: [
      { question: "How long does a web app take to build?", answer: "Most custom platforms take four to ten weeks, depending on how many features are in the first version. I send a written scope with a fixed price before we start." },
      { question: "Will I own the code?", answer: "Yes. The code and the accounts it runs on are yours once the project is paid for." },
    ],
  },
  {
    slug: "ai-chatbot-development",
    name: "AI chatbot development",
    title: "AI Chatbot Development for Business Websites",
    description: "AI chatbots that answer customer questions, qualify enquiries and book calls, built by freelance developer Danish Shafique and added to your existing site.",
    h1: "AI chatbots for business websites",
    intro: [
      "A lot of the questions a business gets are the same ten questions. An AI chatbot can answer those from your own content, any time of day, and pass the real enquiries to you with the details already collected.",
      "I build chatbots that sit on your existing website, so you do not need a rebuild to add one.",
    ],
    includes: [
      "Chatbots trained on your services, prices and FAQs",
      "Lead capture: name, email and what the person needs, sent straight to you",
      "Booking calls or appointments from the chat",
      "Handover to a real person when the bot is not sure",
      "Custom AI agents for internal tasks such as sorting enquiries",
    ],
    work: ["healora", "pluggz"],
    faqs: [
      { question: "Will the chatbot make things up?", answer: "I limit it to your own content and set it to say it does not know rather than guess. It can then hand the question to you." },
      { question: "Can it work with my current website?", answer: "Yes. It can be added to most websites, including WordPress, Shopify and custom builds." },
    ],
  },
  {
    slug: "stripe-integration",
    name: "Stripe payment integration",
    title: "Stripe Payment Integration Developer",
    description: "Stripe checkout, subscriptions, payouts and commission tracking set up by freelance developer Danish Shafique for websites and web apps.",
    h1: "Stripe payment integration",
    intro: [
      "Taking payments online is easy to start and easy to get wrong. I set up Stripe so payments, refunds and payouts are recorded properly and your customers get a clean checkout.",
      "On Pluggz I built Stripe payments together with affiliate commission tracking, so creators can see what they have earned.",
    ],
    includes: [
      "One-off payments and Stripe Checkout",
      "Subscriptions and recurring billing",
      "Stripe Connect payouts for marketplaces",
      "Commission and affiliate tracking",
      "Webhooks so your database always matches Stripe",
    ],
    work: ["pluggz"],
    faqs: [
      { question: "Can you add Stripe to my existing site?", answer: "Usually, yes. I will look at how the site is built and tell you the simplest way to add it." },
      { question: "Do you handle subscriptions?", answer: "Yes, including trials, plan changes, failed payments and customer billing portals." },
    ],
  },
  {
    slug: "business-website-development",
    name: "Business websites and rebuilds",
    title: "Business Website Development and Rebuilds",
    description: "New business websites and rebuilds of old ones by Danish Shafique. Fast, mobile friendly and built to bring in enquiries, for businesses worldwide, including the UK, US, Australia and the Gulf.",
    h1: "Business websites and rebuilds",
    intro: [
      "If your website looks dated, loads slowly or brings in no enquiries, I rebuild it so it does the job a website is meant to do: tell people what you offer and make it easy to contact you.",
      "I have built sites for an estate agency, a live-in care provider and a software studio in the UK.",
    ],
    includes: [
      "New websites for service businesses",
      "Rebuilds of old or slow websites",
      "Property listing, care and service booking pages",
      "Contact forms that send enquiries where you want them",
      "Local and technical SEO set up properly",
    ],
    work: ["blackstone-uk-properties", "grace-and-goodwill", "healora"],
    faqs: [
      { question: "How long does a business website take?", answer: "Usually one to three weeks, depending on how many pages you need and how quickly the content is ready." },
      { question: "Will I be able to edit it myself?", answer: "Yes. If you want to edit text and images yourself, I set up a simple way to do that." },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    title: "Business Workflow Automation Developer",
    description: "Workflow automation by Danish Shafique: enquiries, documents and admin tasks moved between your tools automatically, so your team stops copying data by hand.",
    h1: "Workflow automation for growing businesses",
    intro: [
      "If someone on your team spends hours copying details from emails into a spreadsheet, or chasing the same documents every week, that work can usually be automated.",
      "I connect the tools you already use so data moves on its own, with AI added where it actually helps, such as reading documents or sorting enquiries.",
    ],
    includes: [
      "Sending website enquiries into your CRM, sheet or inbox",
      "Collecting and organising documents",
      "Automatic emails and reminders",
      "AI steps for reading, sorting and summarising",
      "Reports that update themselves",
    ],
    work: ["pluggz", "healora"],
    faqs: [
      { question: "Which tools can you connect?", answer: "Most tools with an API, including Google Workspace, Microsoft 365, CRMs, Stripe and form builders." },
      { question: "What happens if something breaks?", answer: "Each automation logs what it did and alerts you if a step fails, so nothing goes missing quietly." },
    ],
  },
]
