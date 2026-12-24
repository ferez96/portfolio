import {
  community,
  education,
  experience,
  honors,
  profile,
  projects,
  skills,
} from 'app/data/profile'

export default function Page() {
  return (
    <>
      <section className="intro">
        <h1>{profile.name}</h1>
        <p className="lead">{profile.intro}</p>
        <p className="intro-meta">
          {profile.title}, {profile.location}
        </p>
        <ul className="links">
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <a href={profile.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={profile.github}>GitHub</a>
          </li>
        </ul>
      </section>

      <section id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        {experience.map((job) => (
          <article className="row" key={job.company}>
            <p className="aside">{job.period}</p>
            <div>
              <h3>{job.company}</h3>
              <p className="sub">
                {job.role}
                {job.stack && <span className="stack">{job.stack}</span>}
              </p>
              {job.summary && <p>{job.summary}</p>}
              {job.highlights?.map((h) => (
                <div className="highlight" key={h.title}>
                  <h4>{h.title}</h4>
                  <p>{h.body}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        {projects.map((project) => (
          <article className="row" key={project.name}>
            <p className="aside">{project.stack}</p>
            <div>
              <h3>
                <a href={project.href}>{project.name}</a>
              </h3>
              <p>{project.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <dl className="rows-tight">
          {skills.map(({ group, items }) => (
            <div className="row" key={group}>
              <dt className="aside">{group}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="background" aria-labelledby="background-title">
        <h2 id="background-title">Background</h2>
        <div className="row">
          <p className="aside">{education.period}</p>
          <div>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
          </div>
        </div>
        <h3 className="group-title">Competitive programming</h3>
        <dl className="rows-tight">
          {honors.map((honor) => (
            <div className="row" key={honor.body}>
              <dt className="aside">{honor.year}</dt>
              <dd>{honor.body}</dd>
            </div>
          ))}
          {community.map((item) => (
            <div className="row" key={item.body}>
              <dt className="aside">{item.period}</dt>
              <dd>{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
