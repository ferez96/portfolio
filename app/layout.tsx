import './global.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { baseUrl, homeUrl } from './site'
import { profile } from './data/profile'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description: profile.headline,
  openGraph: {
    title: profile.name,
    description: profile.headline,
    url: baseUrl,
    siteName: profile.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: `${baseUrl}/og.png`, width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

/** Tells search engines and AI readers that this page and ferez96.com are one person. */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: ['Duong Thai Minh', 'Ferez'],
  url: homeUrl,
  jobTitle: 'Senior Backend & Distributed Systems Engineer',
  sameAs: [profile.github, profile.linkedin],
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cx(
        'min-h-screen',
        'bg-gradient-to-b from-cyan-50 via-sky-50/90 to-cyan-100/40 text-slate-900',
        'dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/30 dark:text-cyan-50',
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <body className="antialiased w-[calc(100%-2rem)] max-w-xl mx-auto mt-8">
        <div className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
          <Navbar />
          <main>{children}</main>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          />
          <Footer />
          {/* These scripts are served by Vercel only; elsewhere they are a 404 */}
          {process.env.VERCEL && (
            <>
              <Analytics />
              <SpeedInsights />
            </>
          )}
        </div>
      </body>
    </html>
  )
}
