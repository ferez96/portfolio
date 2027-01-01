import './global.css'
import type { Metadata } from 'next'
import { GeistMono } from 'geist/font/mono'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { basePath, baseUrl, homeUrl } from './site'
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

/** ferez96.com keeps the visitor's choice here. Set before first paint, to avoid a flash. */
const themeScript =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}"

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
        'min-h-screen bg-page text-ink',
        GeistMono.variable
      )}
      suppressHydrationWarning
      // Set here, because a stylesheet does not know the base path
      style={
        {
          '--rosette': `url(${basePath}/rosette.svg?v=1)`,
          '--waves': `url(${basePath}/waves.svg?v=1)`,
        } as React.CSSProperties
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <div className="note" aria-hidden="true" />
        <div className="mx-auto w-[calc(100%-3rem)] max-w-5xl pt-12">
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
