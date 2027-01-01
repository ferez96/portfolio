import Link from 'next/link'
import { OwnershipDiagram } from './components/ownership-diagram'
import { aiProducts, career, experience, profile } from 'app/data/profile'

const outlineButton =
  'rounded-lg border border-teal px-4 py-2 font-medium hover:bg-chip'

export default function Page() {
  return (
    <>
      <section className="mb-20 grid items-center gap-10 lg:grid-cols-[1fr_27rem] lg:gap-14">
        <div>
          <h1 className="mb-4 text-4xl font-semibold leading-tight text-balance sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mb-6 max-w-[32rem] text-lg leading-relaxed text-teal sm:text-xl">
            {profile.headline}
          </p>
          <p className="mb-6 max-w-[34rem] leading-relaxed">
            {career.directionSummary}
          </p>
          <p className="mb-1 text-sm text-muted">
            {profile.location} · {profile.timezone.replace(/_/g, ' ')}
          </p>
          <p className="mb-8 text-sm text-muted">
            Open to new roles · {career.workMode} · {career.relocation}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              className="rounded-lg border border-teal bg-teal px-4 py-2 font-medium text-page hover:opacity-90"
              href={`mailto:${profile.email}`}
            >
              Email
            </a>
            <a className={outlineButton} href={profile.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
            <a className={outlineButton} href={profile.github} rel="noopener noreferrer" target="_blank">
              GitHub
            </a>
          </div>
        </div>
        <OwnershipDiagram />
      </section>

      <section className="mb-20">
        <h2 className="mb-6 text-2xl font-semibold">Recent work</h2>
        <ul className="mb-6 border-t border-line">
          {experience.slice(0, 3).map((job) => (
            <li
              key={job.company}
              className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[12rem_1fr_1.6fr]"
            >
              <p className="font-mono text-sm leading-6 text-muted">{job.period}</p>
              <div>
                <h3 className="font-semibold">{job.company}</h3>
                <p className="text-sm text-muted">{job.role}</p>
              </div>
              <p className="max-w-[34rem] text-sm leading-relaxed">{job.highlights?.[0]}</p>
            </li>
          ))}
        </ul>
        <Link className="link font-medium" href="/about">
          Experience and skills
        </Link>
      </section>

      {/* Green in both themes, so the text colours are fixed too */}
      <section className="rounded-2xl bg-green p-6 text-[#12292c] sm:p-10">
        <h2 className="mb-6 text-2xl font-semibold">AI product I built for myself</h2>
        <ul className="space-y-6">
          {aiProducts.map((product) => (
            <li key={product.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[14rem_1fr]">
              <div>
                <h3 className="font-mono text-lg font-semibold">
                  {product.href ? (
                    <a
                      className="underline decoration-2 underline-offset-4 hover:text-[#14595f]"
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
                <p className="text-sm text-[#3a5356]">
                  {product.stack}
                  {product.href ? '' : ' · private repository'}
                </p>
              </div>
              <p className="max-w-[36rem] leading-relaxed">{product.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
