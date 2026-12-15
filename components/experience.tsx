'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      type: "work",
      title: "Android Developer Intern",
      company: "Quix Technologies Pvt Ltd",
      period: "August 2025 – September 2025 (7 Weeks)",
      description:
        "Completed a 7-week on-site internship in Android Development where I gained hands-on experience building modern Android applications using Kotlin. Worked in a professional office environment, developed real-world app features, and collaborated with the development team to strengthen technical and communication skills.",
      highlights: ["Kotlin & Android Studio", "Firebase Authentication", "To-Do Application", "Form Validation", "UI/UX Implementation", "Team Collaboration"],
      location: "Rawalpindi, Pakistan",
    },
    {
      type: "work",
      title: "Freelancer",
      company: "Fiverr",
      period: "Ongoing",
      description:
        "Completed 20+ projects with consistent 5-star ratings across multiple domains including web development, programming assignments, and AI/ML projects. Managed client communication, ensured timely delivery, and maintained high-quality standards.",
      highlights: ["20+ completed projects", "5-star ratings", "Multiple project types", "Client management"],
    },
    {
      type: "work",
      title: "Administrative Assistant Intern",
      company: "Alkhidmat Foundation",
      period: "2023",
      description: "Performed data entry and report management using Excel. Maintained documentation and office records with attention to detail.",
      highlights: ["Data entry & management", "Report generation", "Document handling", "Organization"],
    },
  ]

  const education = [
    {
      degree: "Bachelor of Computer Science (BCS)",
      institution: "Capital University of Sciences and Technology (CUST)",
      location: "Islamabad",
      period: "September 2022 – Present",
      cgpa: "3.71",
      highlights: ["Strong academic performance", "Comprehensive computer science curriculum", "Practical project experience"],
    },
    {
      degree: "Front-End Development Certification",
      institution: "PFTP (Pakistan Front-End Training Program)",
      completed: "October 2023",
      highlights: ["Advanced front-end concepts", "Responsive web design", "Modern JavaScript frameworks"],
    },
  ]

  const availability = [
    { label: "Part-Time Roles", available: true },
    { label: "Full-Time Roles", available: true },
    { label: "Night Shifts", available: true },
    { label: "Remote Work", available: true },
  ]

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Work Experience */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Briefcase className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-3xl font-bold tracking-tighter">Work Experience</h2>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <Card
                key={idx}
                className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-slate-800"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-slate-900 dark:text-white">{exp.title}</CardTitle>
                      <CardDescription className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        {exp.company}
                      </CardDescription>
                      {exp.location && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{exp.location}</p>
                      )}
                    </div>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {exp.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-600 dark:text-slate-400">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight, i) => (
                      <Badge
                        key={i}
                        className="bg-emerald-100 text-emerald-800 border-0"
                        variant="secondary"
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <h2 className="text-3xl font-bold tracking-tighter">Education</h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <Card
                key={idx}
                className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-slate-800"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-slate-900 dark:text-white">{edu.degree}</CardTitle>
                      <CardDescription className="text-blue-600 dark:text-blue-400 font-semibold">
                        {edu.institution}
                      </CardDescription>
                      {edu.location && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{edu.location}</p>
                      )}
                    </div>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      {edu.period || edu.completed}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {edu.cgpa && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 dark:text-blue-300">CGPA: {edu.cgpa}</p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, i) => (
                      <Badge
                        key={i}
                        className="bg-blue-100 text-blue-800 border-0"
                        variant="secondary"
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div>
          <h2 className="text-3xl font-bold tracking-tighter mb-10">Availability</h2>
          <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20">
            <CardContent className="pt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availability.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm"
                  >
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
