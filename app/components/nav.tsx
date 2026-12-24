'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = {
  '/': {
    name: 'home',
  },
  '/about': {
    name: 'about',
  },
  '/work': {
    name: 'work',
  },
}

export function Navbar() {
  const pathname = usePathname()

  return (
    <aside className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            {Object.entries(navItems).map(([path, { name }]) => {
              const isCurrent =
                path === '/' ? pathname === '/' : pathname.startsWith(path)
              return (
                <Link
                  key={path}
                  href={path}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="transition-all text-slate-800 hover:text-cyan-700 dark:text-cyan-100/90 dark:hover:text-cyan-300 flex align-middle relative py-1 px-2 m-1 aria-[current=page]:text-cyan-700 dark:aria-[current=page]:text-cyan-300 aria-[current=page]:font-medium"
                >
                  {name}
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
