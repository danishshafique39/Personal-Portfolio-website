import { caseStudies } from "@/lib/case-studies"
import { servicesList } from "@/lib/services"
import { PERSON, SITE_URL } from "@/lib/site"

export function GET() {
  const clientWork = caseStudies.map((study) => `- [${study.name}](${SITE_URL}/work/${study.slug}): ${study.summary}`).join("\n")
  const services = servicesList.map((service) => `- [${service.name}](${SITE_URL}/services/${service.slug}): ${service.description}`).join("\n")
  const body = `# Muhammad Danish Shafique\n\n> Muhammad Danish Shafique (also known as Danish Shafique or Muhammad Danish) is a freelance full-stack developer based in Islamabad, Pakistan. Builds web apps, Stripe platforms, AI chatbots and workflow automations for businesses worldwide, including the UK, US, Australia and the Gulf. 20+ projects delivered since 2023, 5.0 rating on Fiverr. Works during clients' business hours.\n\n## Services\n${services}\n\n## Client work\n${clientWork}\n\n## About\n- [About Muhammad Danish Shafique](${SITE_URL}/about)\n- [Resume (PDF)](${SITE_URL}/muhammad-danish-shafique-resume.pdf)\n\n## Contact\n- Email: ${PERSON.email}\n- [LinkedIn](${PERSON.linkedin})\n- [Fiverr](${PERSON.fiverr})\n- [GitHub](${PERSON.github})\n`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
