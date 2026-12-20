'use client'

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import MagneticButton from "@/components/magnetic-button"

const services = ["Next.js web apps", "Stripe platforms", "AI chatbots", "AI automation"]

export default function Hero() {
  const [serviceIndex, setServiceIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const interval = setInterval(() => setServiceIndex((index) => (index + 1) % services.length), 3500)
    return () => clearInterval(interval)
  }, [shouldReduceMotion])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 md:px-6 overflow-hidden bg-transparent">
      <div className="absolute inset-0 -z-10 bg-transparent overflow-hidden">
        <motion.div animate={shouldReduceMotion ? {} : { x: [0, 80, -40, 0], y: [0, -80, 40, 0], scale: [1, 1.2, 0.9, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px]" />
        <motion.div animate={shouldReduceMotion ? {} : { x: [0, -60, 80, 0], y: [0, 80, -60, 0], scale: [1, 0.9, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-40 right-20 w-96 h-96 bg-teal-500/20 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      </div>
      <div className="space-y-6 max-w-4xl mx-auto w-full flex flex-col items-center pt-24 pb-10 z-10">
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 rounded-full blur-[12px] opacity-75 animate-pulse" />
          <div className="absolute -inset-[3px] bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="relative w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-[4px] border-slate-950 bg-slate-900">
            <Image src="/danish-photo.jpeg" alt="Muhammad Danish Shafique" fill sizes="(max-width: 768px) 144px, 160px" className="object-cover object-top scale-[1.05]" priority />
          </div>
        </div>
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-400">Freelance full-stack developer · Islamabad · working in your time zone</p>
        <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Muhammad Danish Shafique</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl text-balance">Freelance Next.js developer for UK businesses</h1>
        <div className="min-h-10 flex items-center justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p key={serviceIndex} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.35 }} className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent tracking-wide">{services[serviceIndex]}</motion.p>
          </AnimatePresence>
        </div>
        <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">I build web apps and AI automations for businesses worldwide, including the UK, US, Australia and the Gulf. 20+ projects delivered since 2023, 5.0 on Fiverr.</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center pt-4 w-full px-4 sm:px-0">
          <MagneticButton><Button asChild size="lg" className="relative overflow-hidden group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all duration-300 w-full h-12 px-8"><Link href="#work">See client work</Link></Button></MagneticButton>
          <MagneticButton><Button asChild variant="outline" size="lg" className="border-slate-800 text-slate-300 hover:text-white bg-slate-900/40 hover:bg-slate-900/80 backdrop-blur-sm transition-all duration-300 w-full h-12 px-8"><Link href="#contact">Start a project</Link></Button></MagneticButton>
        </div>
      </div>
    </section>
  )
}
