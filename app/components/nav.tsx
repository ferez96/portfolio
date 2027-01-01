'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { homeUrl } from 'app/site'

const linkClass =
  'rounded-md px-2 py-1 hover:bg-chip aria-[current=page]:bg-chip aria-[current=page]:font-medium aria-[current=page]:text-primary'

const navItems = {
  '/': {
    name: 'Portfolio',
  },
  '/about': {
    name: 'About',
  },
}

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="mb-14 sm:mb-20">
      <nav className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3" id="nav">
        {/* Plain links: these pages are outside this app */}
        <a className="text-xl font-bold hover:text-primary" href={homeUrl}>
          Ferez
        </a>
        <div className="-mx-2 flex flex-wrap items-center gap-1">
          {Object.entries(navItems).map(([path, { name }]) => {
            const isCurrent =
              path === '/' ? pathname === '/' : pathname.startsWith(path)
            return (
              <Link
                key={path}
                href={path}
                aria-current={isCurrent ? 'page' : undefined}
                className={linkClass}
              >
                {name}
              </Link>
            )
          })}
          <a className={linkClass} href={`${homeUrl}blog/`}>
            Blog
          </a>
        </div>
      </nav>
    </header>
  )
}
