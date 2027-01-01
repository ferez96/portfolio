import type { Metadata } from 'next'
import {
  career,
  education,
  experience,
  honors,
  profile,
  skills,
} from 'app/data/profile'

export const metadata: Metadata = {
  title: 'About',
  description: `${profile.name} — experience, skills, and career direction.`,
}

function SkillBlock({
  title,
  items,
}: {
  title: string
  items: readonly string[]
}) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-medium text-muted">{title}</h3>
      <ul className="flex flex-wrap gap-2 text-sm">
        {items.map((item) => (
          <li key={item} className="rounded-lg bg-chip px-3 py-1">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Heading on the left, content on the right; stacked on small screens. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-4 border-t border-line pt-8 md:grid-cols-[12rem_1fr]">
      <h2 className="text-xl font-semibold md:sticky md:top-8 md:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <section className="space-y-12">
      <header>
        <h1 className="mb-4 text-4xl font-semibold leading-tight text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mb-6 max-w-[40rem] text-lg leading-relaxed text-primary sm:text-xl">{profile.headline}</p>
        <dl className="text-sm space-y-1 text-muted">
          <div>
            <dt className="inline font-medium">Location · </dt>
            <dd className="inline">{profile.location}</dd>
          </div>
          <div>
            <dt className="inline font-medium">Timezone · </dt>
            <dd className="inline">{profile.timezone}</dd>
          </div>
          <div>
            <dt className="inline font-medium">English · </dt>
            <dd className="inline">{profile.englishForWork}</dd>
          </div>
        </dl>
      </header>

      <Block title="Contact">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a
              className="link"
              href={profile.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              className="link"
              href={profile.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </li>
        </ul>
      </Block>

      <Block title="Education">
        {education.map((edu) => (
          <div key={edu.school} className="text-sm">
            <p className="font-medium">{edu.school}</p>
            <p className="text-muted">
              {edu.degree} · {edu.period}
            </p>
          </div>
        ))}
      </Block>

      <Block title="Career direction">
        <p className="mb-6 max-w-[38rem] leading-relaxed">
          {career.directionSummary}
        </p>
        <div className="max-w-[33rem] space-y-4 text-sm">
          <div>
            <h3 className="font-medium mb-1">Open to</h3>
            <p className="text-muted">
              {career.lookingFor} · {career.workMode} · {career.relocation}
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Experience & domains</h3>
            <p className="text-muted">
              Backend-focused experience: {career.yearsExperienceBackend} years · Domains:{' '}
              {career.domains.join(', ')}
            </p>
          </div>
        </div>
      </Block>

      <Block title="Skills">
        <div className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
          <SkillBlock title="Top" items={skills.topSkills} />
          <SkillBlock title="Spoken languages" items={skills.spokenLanguages} />
          <SkillBlock title="Programming languages" items={skills.programmingLanguages} />
          <SkillBlock title="Backend & architecture" items={skills.backendArchitecture} />
          <SkillBlock title="Protocols" items={skills.protocols} />
          <SkillBlock title="Datastores" items={skills.datastores} />
          <SkillBlock title="Messaging" items={skills.messaging} />
          <SkillBlock title="Cloud & infra" items={skills.cloudInfra} />
          <SkillBlock title="Observability & ops" items={skills.observabilityOps} />
          <SkillBlock title="CI/CD & tooling" items={skills.cicdTooling} />
          {/* Full sentences, so a list instead of chips */}
          <div className="lg:col-span-2">
            <h3 className="mb-2 text-sm font-medium text-muted">Production AI & tooling</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {skills.productionAiAndTooling.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block title="Experience">
        <div className="space-y-8">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="relative border-l-2 border-[#8fcfc6] pl-6 text-sm before:absolute before:left-[-7px] before:top-1.5 before:h-3 before:w-3 before:rounded-full before:bg-primary">
              <div className="mb-3">
                <h3 className="text-lg font-semibold">{job.company}</h3>
                <p className="text-muted">
                  {job.role} · {job.period}
                  {job.location ? ` · ${job.location}` : ''}
                </p>
              </div>
              {job.highlights && job.highlights.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                  {job.highlights.map((h, i) => (
                    <li key={i} className="max-w-[33rem]">{h}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Block>

      <Block title="Honors">
        <ul className="list-disc pl-5 space-y-1 text-sm">
          {honors.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </Block>
    </section>
  )
}
