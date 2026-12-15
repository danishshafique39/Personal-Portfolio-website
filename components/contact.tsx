"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Linkedin } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

export default function Contact() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const formspreeEndpoint = "https://formspree.io/f/xblkrdyk"

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus({ success: true, message: "Your message has been sent successfully!" })
        setFormData({ name: "", email: "", subject: "", message: "" }) // Clear form
      } else {
        const data = await response.json()
        setSubmitStatus({ success: false, message: data.error || "Failed to send message. Please try again." })
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus({ success: false, message: "An unexpected error occurred. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    if (submitStatus) {
      toast({
        title: submitStatus.success ? "Success!" : "Error!",
        description: submitStatus.message,
        variant: submitStatus.success ? "default" : "destructive",
      })
    }
  }, [submitStatus, toast])

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900"
    >
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium mb-3 md:mb-4">
            <Mail className="h-4 w-4" />
            Contact Me
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Do you want to connect me to discuss potential opportunities? Feel free to reach out!
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:gap-12 md:grid-cols-2 items-start">
          {/* Contact Info Section */}
          <div className="space-y-6 md:space-y-8 p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-full flex-shrink-0">
                <Mail className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-slate-900 dark:text-white">Email</h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg">danishshafique39@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-full flex-shrink-0">
                <Phone className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-slate-900 dark:text-white">Phone</h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg">(+92)3267455033</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-full flex-shrink-0">
                <MapPin className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-slate-900 dark:text-white">Location</h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Islamabad, Pakistan</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-full flex-shrink-0">
                <Linkedin className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-slate-900 dark:text-white">LinkedIn</h3>
                <a 

                  href="https://www.linkedin.com/in/muhammad-danish-shafique" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-600 dark:text-slate-400 text-lg hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <u>Muhammad Danish Shafique</u>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Input
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Input
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                className="border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <Textarea
                placeholder="Your message"
                className="min-h-[150px]"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
