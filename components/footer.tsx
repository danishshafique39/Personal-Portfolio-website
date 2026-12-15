import { Github, Linkedin, Facebook } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="py-8 sm:py-10 bg-slate-900 text-slate-300">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="flex flex-col gap-4 sm:gap-6 md:flex-row justify-between items-center">
          <div className="mb-0">
            <p className="text-xs sm:text-sm text-center md:text-left">© 2025 Muhammad Danish. All rights reserved.</p>
          </div>

          <div className="flex gap-4 sm:gap-6">
            <Link href="https://github.com/danishshafique39" className="hover:text-white transition-colors">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/muhammad-danish-shafique"
              className="hover:text-white transition-colors"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link
              href="https://www.facebook.com/share/1EoTNvfhKp/?mibextid=qi2Omg"
              className="hover:text-white transition-colors"
            >
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
