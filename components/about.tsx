import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-blue-50 dark:bg-slate-900">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 lg:gap-12">
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl">
  <Image
    src="/danish-photo.jpeg"
    alt="Muhammad Danish"
    width={500}
    height={600}
    className="w-full h-auto rounded-xl"
  />
</div>
          </div>
          <div className="w-full md:w-1/2 space-y-4 md:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter">About Me</h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              I’m a Computer Science final year student at Capital University of Sciences and Technology (CUST), Islamabad with a CGPA of 3.72. I have a strong passion for programming, app development, modern web technologies, and blockchain systems. I’m skilled in C++ and Python, which have helped me build solid problem-solving abilities and strong software development foundations.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              I've successfully completed 20+ freelance projects on Fiverr with 5-star ratings. I'm proficient in Full-Stack development with expertise in REST APIs, JWT authentication, database design, and cloud deployment on Vercel and Railway. I'm currently diving deeper into AI and machine learning to create intelligent, real-world applications. My interest lies in combining smart algorithms with clean UI to deliver meaningful user experiences.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Outside of coding, I enjoy exploring new tools in AI, contributing to open-source, and staying on top of cloud tech trends like AWS.
            </p>
            <div className="pt-2 md:pt-4">
              <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white w-full sm:w-auto">
                <Link
                  href="https://drive.google.com/file/d/1CvGTXUqpQ9nb_1eyfmZ1sAqt-tR2zeJE/view?usp=sharing"
                  download
                >
                  Download Resume
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
