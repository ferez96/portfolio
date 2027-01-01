import { portfolioRepoUrl, profile } from 'app/data/profile'
import { homeUrl } from 'app/site'

function ArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  )
}

const linkClass =
  'flex items-center transition-all hover:text-primary'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line pb-12 text-sm text-muted">
      <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
        <li>
          <a className={linkClass} href={homeUrl}>
            <p>ferez96.com</p>
          </a>
        </li>
        <li>
          <a className={linkClass} href={`mailto:${profile.email}`}>
            <p>email</p>
          </a>
        </li>
        <li>
          <a
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
            href={profile.linkedin}
          >
            <ArrowIcon />
            <p className="ml-2">linkedin</p>
          </a>
        </li>
        <li>
          <a
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
            href={profile.github}
          >
            <ArrowIcon />
            <p className="ml-2">github</p>
          </a>
        </li>
        <li>
          <a
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
            href={portfolioRepoUrl}
          >
            <ArrowIcon />
            <p className="ml-2">site source</p>
          </a>
        </li>
      </ul>
      <p className="mt-6">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}
