'use client'

import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Reveal, RevealItem } from "@/components/reveal"
import { Award, Code, BookOpen } from "lucide-react"
import MagneticButton from "@/components/magnetic-button"

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 md:py-24 bg-slate-50/40 dark:bg-slate-950/40 border-t border-slate-200/30 dark:border-slate-800/30 backdrop-blur-[2px]">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <Reveal stagger={0.15} className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
          <RevealItem className="w-full md:w-1/2 flex justify-center">
            <div className="relative group max-w-xs sm:max-w-sm w-full aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 p-3 backdrop-blur-md shadow-xl">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950">
                <Image src="/danish-photo.jpeg" alt="Muhammad Danish Shafique, freelance full-stack developer in Islamabad" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          </RevealItem>
          <RevealItem className="w-full md:w-1/2 space-y-6 md:space-y-8">
            <div className="space-y-3"><h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">About</h2><div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" /></div>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>I&apos;m Danish, a freelance developer based in Islamabad. I work with businesses worldwide, including the UK, US, Australia and the Gulf. It usually starts with a website that&apos;s out of date, a process someone is still doing by hand, or an idea for a platform that needs to be built properly.</p>
              <p>Day to day I work in Next.js, React, Node.js, PostgreSQL and Prisma, with Stripe when payments are involved. I also set up AI chatbots and workflow automations for enquiries and paperwork, which is where a lot of teams lose hours every week.</p>
              <p>I agree a fixed price before starting, show progress every week, and stay on for support after launch. I graduated in Computer Science from CUST with a CGPA of 3.72.</p>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/20"><Code className="h-5 w-5 text-emerald-500 mb-2" /><div className="text-lg font-bold text-slate-900 dark:text-white">20+</div><div className="text-[11px] text-slate-500">Client projects</div></div>
              <div className="p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/20"><Award className="h-5 w-5 text-teal-500 mb-2" /><div className="text-lg font-bold text-slate-900 dark:text-white">5.0</div><div className="text-[11px] text-slate-500">On Fiverr</div></div>
              <div className="p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/20"><BookOpen className="h-5 w-5 text-cyan-500 mb-2" /><div className="text-lg font-bold text-slate-900 dark:text-white">Since 2023</div><div className="text-[11px] text-slate-500">Freelance work</div></div>
            </div>
            <div className="pt-4"><MagneticButton><Button asChild className="relative overflow-hidden group bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold w-full sm:w-auto h-11 px-6"><Link href="/muhammad-danish-shafique-resume.pdf" target="_blank" rel="noopener noreferrer">Download Resume</Link></Button></MagneticButton></div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  )
}
