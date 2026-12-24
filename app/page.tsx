import Link from 'next/link'
import { aiProducts, career, profile } from 'app/data/profile'

export default function Page() {
  return (
    <section>
      <h1 className="mb-3 text-2xl font-semibold tracking-tighter text-slate-900 dark:text-cyan-50">
        {profile.name}
      </h1>
      <p className="mb-4 text-sm leading-relaxed text-cyan-900/90 dark:text-cyan-200/90">
        {profile.headline}
      </p>
      <p className="mb-2 text-sm text-cyan-800/85 dark:text-cyan-400/85">
        {profile.location} · {profile.timezone.replace(/_/g, ' ')}
      </p>
      <p className="mb-6 text-sm text-cyan-800/85 dark:text-cyan-400/85">
        Open to new roles · {career.workMode} · {career.relocation}
      </p>
      <p className="mb-8 text-sm leading-relaxed text-slate-800 dark:text-cyan-50/90">
        {career.directionSummary}
      </p>
      <div className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <a
          className="underline decoration-cyan-400/60 hover:text-cyan-800 dark:hover:text-cyan-200"
          href={`mailto:${profile.email}`}
        >
          Email
        </a>
        <a
          className="underline decoration-cyan-400/60 hover:text-cyan-800 dark:hover:text-cyan-200"
          href={profile.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn
        </a>
        <a
          className="underline decoration-cyan-400/60 hover:text-cyan-800 dark:hover:text-cyan-200"
          href={profile.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub
        </a>
        <Link
          className="underline decoration-cyan-400/60 hover:text-cyan-800 dark:hover:text-cyan-200"
          href="/about"
        >
          Experience and skills
        </Link>
      </div>
      <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-cyan-50">
        AI products I built for myself
      </h2>
      <ul className="mb-10 space-y-4 text-sm leading-relaxed">
        {aiProducts.map((product) => (
          <li key={product.name}>
            <h3 className="font-semibold text-slate-900 dark:text-cyan-50">
              {product.href ? (
                <a
                  className="underline decoration-cyan-400/60 hover:text-cyan-800 dark:hover:text-cyan-200"
                  href={product.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {product.name}
                </a>
              ) : (
                product.name
              )}
            </h3>
            <p className="text-cyan-800/85 dark:text-cyan-400/85">
              {product.stack}
              {product.href ? '' : ' · private repository'}
            </p>
            <p className="text-slate-800 dark:text-cyan-50/90">{product.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
