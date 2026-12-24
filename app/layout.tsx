import './global.css'
import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { baseUrl } from './site'
import { profile } from './data/profile'

const title = `${profile.name}, ${profile.title}`
const ogImage = {
  url: `${baseUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: title,
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  alternates: { canonical: `${baseUrl}/` },
  openGraph: {
    title,
    description: profile.description,
    url: `${baseUrl}/`,
    siteName: profile.name,
    locale: 'en_US',
    type: 'website',
    images: [ogImage],
  },
  twitter: { card: 'summary_large_image', images: [ogImage] },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf7f0' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1815' },
  ],
}

const nav = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['background', 'Background'],
] as const

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="inner">
            <Link className="brand" href="/">
              {profile.handle}
            </Link>
            <nav aria-label="Sections">
              {nav.map(([id, label]) => (
                <Link key={id} href={`/#${id}`}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="inner">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </footer>
        {/* These scripts only exist on Vercel; on GitHub Pages they 404. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
