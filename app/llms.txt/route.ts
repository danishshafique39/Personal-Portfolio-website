import { caseStudies } from "@/lib/case-studies"
import { PERSON, SITE_URL } from "@/lib/site"

export function GET() {
  const clientWork = caseStudies.map((study) => `- [${study.name}](${SITE_URL}/work/${study.slug}): ${study.summary}`).join("\n")
  const body = `# Muhammad Danish Shafique\n\n> Freelance full-stack developer based in Islamabad, Pakistan. Builds web apps, Stripe platforms, AI chatbots and n8n workflow automations for small and mid-sized businesses, mostly in the UK. 20+ projects delivered since 2023, 5.0 rating on Fiverr. Works during clients' business hours.\n\n## Services\n- Custom web apps and platforms: Next.js, React, Node.js, TypeScript, PostgreSQL, Prisma\n- Payments: Stripe integration, commission and affiliate tracking\n- AI chatbots and AI agents for enquiries and support\n- n8n workflow automation for enquiries, documents and admin\n- Rebuilds of old business websites\n\n## Client work\n${clientWork}\n\n## Contact\n- Email: ${PERSON.email}\n- [LinkedIn](${PERSON.linkedin})\n- [Fiverr](${PERSON.fiverr})\n- [GitHub](${PERSON.github})\n`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
