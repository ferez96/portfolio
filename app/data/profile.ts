/** Site & resume content — single source of truth. */
export const profile = {
  name: 'Dương Thái Minh',
  headline:
    'Senior Backend & Distributed Systems Engineer. 7+ years in Go and Python, now building with AI and agent systems.',
  email: 'minh9a4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ferez96',
  github: 'https://github.com/ferez96',
  location: 'Ho Chi Minh City, Vietnam',
  timezone: 'Asia/Ho_Chi_Minh',
  englishForWork: 'communication & collaboration',
} as const

export const education = [
  {
    school: 'Ho Chi Minh City University of Technology (HCMUT)',
    degree: 'B.Sc. Computer Science',
    period: '2014–2020',
  },
] as const

export const career = {
  directionSummary:
    'I own and operate backend systems in production: diagnose them, migrate them and keep them running. At Axon that meant the services behind evidence markers and AI video redaction, across 10 production environments, on a platform serving 18,000+ law enforcement agencies. I bring AI into that work with the same bar: guardrails enforced by code and results that can be checked.',
  lookingFor: 'Senior backend and distributed systems roles',
  yearsExperienceBackend: '7+',
  domains: ['Public Safety', 'Video Processing', 'Payroll', 'Accounting & Finance'],
  workMode: 'Remote, or in Ho Chi Minh City',
  relocation: 'Open to relocation',
} as const

export const skills = {
  topSkills: ['Algorithms', 'Go', 'Distributed Systems'],
  spokenLanguages: ['English', 'Vietnamese'],
  programmingLanguages: ['Go', 'Python', 'Java', 'C++'],
  backendArchitecture: [
    'Distributed systems',
    'Microservices',
    'Event-driven architecture',
    'API design',
    'Domain modeling',
    'Data pipelines',
  ],
  protocols: ['REST', 'gRPC', 'WebSocket'],
  datastores: [
    'PostgreSQL',
    'Azure SQL',
    'MySQL',
    'Cassandra',
    'Redis',
    'Azure Blob Storage',
  ],
  messaging: ['Kafka', 'ActiveMQ', 'RabbitMQ'],
  cloudInfra: ['Kubernetes', 'Docker', 'Terraform', 'ArgoCD'],
  observabilityOps: [
    'Prometheus',
    'Grafana',
    'OpenTelemetry',
    'Splunk',
    'Sentry',
    'Opsgenie',
  ],
  cicdTooling: [
    'GitHub Actions',
    'Jenkins',
    'TeamCity',
    'Makefile',
    'Shell scripting',
  ],
  productionAiAndTooling: [
    'ML-backed features in production (integration, evaluation, operational concerns)',
    'Cost / load / latency trade-offs for AI pipelines',
    'Automation with AI and building agent systems',
    'Claude Code (subagents, skills, hooks), MCP servers, semantic search',
    'AI-augmented development workflows (code review, iteration speed)',
  ],
} as const

export type ExperienceItem = {
  company: string
  period: string
  role: string
  location?: string
  highlights?: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'GHN (Giao Hàng Nhanh)',
    period: 'Jul 2026 – Oct 2026',
    role: 'Senior Staff Engineer (Go)',
    location: 'Ho Chi Minh City, Vietnam',
    highlights: [
      'Payroll and compensation systems, HR & Workforce team',
      'Commission policy simulator, sole engineer from design through testing: built to show the payroll effect of a policy change before it runs, instead of working it out in Excel; Go, PostgreSQL, gRPC and OpenTelemetry, with a React and TypeScript frontend',
      'Designed it with a deterministic mode from the start, so the calculation runs without an LLM and is built never to return a silently wrong number',
    ],
  },
  {
    company: 'Axon',
    period: 'Mar 2022 – Dec 2025',
    role: 'Software Engineer II (Go)',
    highlights: [
      'Backend services for evidence markers, AI video redaction and video rendering, across 10 production environments, on a platform serving 18,000+ law enforcement agencies',
      'Kubernetes, Azure SQL, Cassandra, Redis, Kafka, ActiveMQ, Terraform, ArgoCD, Prometheus, Grafana, OpenTelemetry, Splunk',
      'Marker Management Service (Owner) — migrated Marker from monolith to standalone microservice on Kubernetes with zero downtime; found that one screen hid two separate domains and consolidated only the one where five services wrote to the same data; standardized REST APIs, migrated UI, deprecated legacy API; documentation and handoff with sign-off',
      'Face Re-identification (partial technical design lead) — co-led design for AI face detection and identity grouping; evaluated options with cost/load/storage estimates; defended the design in formal design review; backend implementation with small team; shipped as part of Axon Top 5 Giant Leaps 2024',
      'Video render workers — worked with a senior engineer on a latency incident caused by CPU starvation among 140 pods; after the requests and limits were re-tuned, the CPU floor per pod under contention went from about 4.5 to 10 cores',
    ],
  },
  {
    company: 'Teko',
    period: 'Sep 2019 – Jan 2022',
    role: 'Backend Engineer (Go / Python)',
    highlights: [
      'Invoice calculation for millions of orders, financial transaction processing and finance document management',
      'Developed Finance Management Service (Python Flask) and Billing Service (Golang)',
      'Implemented APIs per cross-service contracts; large-scale financial data for reporting and billing',
    ],
  },
  {
    company: 'Yedda.AI',
    period: 'Dec 2020 – May 2021',
    role: 'Software Engineer',
    location: 'Ho Chi Minh City, Vietnam',
    highlights: ['Marketplace backend and data models'],
  },
  {
    company: 'Bach Khoa Algorithms Club',
    period: '2019 – Oct 2020',
    role: 'Founder',
  },
  {
    company: 'VNG (Zalo)',
    period: 'Jan 2019 – May 2019',
    role: 'Associate Software Developer (Java / C++)',
    highlights: ['Internal JVM profiling library for APM and dashboard visualization'],
  },
  {
    company: "Ho Chi Minh University of Technology's Olympiad in Informatics Team",
    period: 'Oct 2018 – Dec 2018',
    role: 'Coach',
  },
  {
    company: 'VNG (Zalo)',
    period: 'Apr 2018 – Sep 2018',
    role: 'Collaborator',
  },
  {
    company: 'VNG (Zalo)',
    period: 'Jan 2018 – Mar 2018',
    role: 'Intern',
  },
]

/** AI tools built for personal use. */
export const aiProducts: {
  name: string
  stack: string
  body: string
  href?: string
}[] = [
  {
    name: 'Agent harness',
    stack: 'Claude Code, Python, Go',
    body: 'The system my coding agents run in: a crew of review agents, guardrails enforced by code instead of prompts, health checks that catch silent failures, and a Telegram bridge.',
  },
  {
    name: 'jarvis-agent',
    stack: 'Python, Chroma, MCP',
    body: 'Retrieval over my own notes in Vietnamese and English. Indexing runs locally, access is read-only, and coding agents query it through MCP.',
  },
  {
    name: 'repo-inspector',
    stack: 'Python',
    body: 'A code knowledge base where every claim cites its evidence in the source, so an answer can be checked instead of trusted.',
  },
  {
    name: 'career-path',
    stack: 'Claude plugin',
    body: 'Five skills for running a software engineering job search from your own notes: profile, tailored CVs, application pipeline and company research.',
    href: 'https://github.com/ferez96/career-path-2026',
  },
]

export const honors = [
  'Vietnam Informatics Olympiad 2017 — First Prize',
  'ACM-ICPC 2016 — Vietnam National Rank 19; Asia Nha Trang Regional Rank 38',
] as const

export const portfolioRepoUrl = 'https://github.com/ferez96/portfolio'
