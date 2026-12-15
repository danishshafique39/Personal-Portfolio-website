import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import Navbar from '@/components/navbar'
import CursorFollower from '@/components/cursor-follower'
import { PERSON, SITE_URL } from '@/lib/site'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

const title = 'Muhammad Danish Shafique | Freelance Next.js & AI Automation Developer'
const description = 'Freelance full-stack developer in Islamabad building web apps, Stripe platforms, AI chatbots and workflow automations for UK and international businesses. 20+ projects, 5.0 on Fiverr.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Muhammad Danish Shafique' },
  description,
  alternates: { canonical: '/' },
  authors: [{ name: PERSON.name }],
  creator: PERSON.name,
  openGraph: {
    type: 'website', url: SITE_URL, siteName: PERSON.name, title,
    description: 'Web apps, Stripe platforms, AI chatbots and workflow automations for UK and international businesses.',
    locale: 'en_GB',
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  // verification: { google: 'ADD_GOOGLE_SEARCH_CONSOLE_VERIFICATION' },
}

export const viewport: Viewport = { themeColor: '#0f1a2b' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className="bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <CursorFollower />
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
