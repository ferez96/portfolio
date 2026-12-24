/** Site & resume content: single source of truth. */
export const profile = {
  name: 'Dương Thái Minh',
  handle: 'Ferez',
  title: 'Senior Software Engineer',
  intro:
    'I build backend systems in Go. Over 7+ years that has meant distributed services for public safety, video processing and finance.',
  description:
    'Senior Software Engineer in Ho Chi Minh City. 7+ years of backend work: Go, distributed systems, competitive programming.',
  email: 'minh9a4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ferez96',
  github: 'https://github.com/ferez96',
  location: 'Ho Chi Minh City, Vietnam',
} as const

export type Job = {
  company: string
  period: string
  role: string
  stack?: string
  summary?: string
  highlights?: { title: string; body: string }[]
}

export const experience: Job[] = [
  {
    company: 'Axon',
    period: 'Mar 2022 – Dec 2025',
    role: 'Software Engineer II',
    stack: 'Go',
    summary:
      '6+ microservices across 10 production environments, on a platform serving 18,000+ law enforcement agencies.',
    highlights: [
      {
        title: 'Marker Management Service, owner',
        body: 'Led its extraction from the monolith into a standalone service on Kubernetes. Traced fragmented write ownership across 5 services, centralized the domain logic, standardized the REST APIs and deprecated the legacy one. Change cycles went from days to hours.',
      },
      {
        title: 'Face Re-Identification, design co-lead',
        body: 'Identity clustering across 12 hours of video evidence. Compared options on cost, load and storage, defended the design before department leadership, then built the backend with a small team. Part of Axon\'s Top 5 Giant Leaps 2024.',
      },
    ],
  },
  {
    company: 'Teko',
    period: 'Sep 2019 – Jan 2022',
    role: 'Backend Engineer',
    stack: 'Go, Python',
    summary:
      'Built the Billing Service (Go) and the Finance Management Service (Python, Flask): invoice calculation for millions of orders, financial transaction processing and finance document management.',
  },
  {
    company: 'Yedda.AI',
    period: 'Dec 2020 – May 2021',
    role: 'Software Engineer',
    summary: 'Marketplace backend and data models.',
  },
  {
    company: 'VNG (Zalo)',
    period: 'Jan 2018 – May 2019',
    role: 'Intern, then Collaborator, then Associate Software Developer',
    stack: 'Java, C++',
    summary: 'Internal JVM profiling library for APM and dashboard visualization.',
  },
]

export const projects = [
  {
    name: 'Progames',
    href: 'https://github.com/ferez96/progames',
    stack: 'Go, SQLite, Docker, HTMX',
    body: 'A platform where code plays the game. Players submit Go bots that compete at Caro (Gomoku); the system compiles them, runs each one in an isolated container and replays the match move by move.',
  },
  {
    name: 'career-path',
    href: 'https://github.com/ferez96/career-path-2026',
    stack: 'Claude plugin',
    body: 'Five skills for running a software engineering job search from your own notes: profile, tailored CVs, application pipeline and company research.',
  },
  {
    name: 'Road2BlackRed',
    href: 'https://github.com/ferez96/road2blackred',
    stack: 'C++, Go, Python',
    body: 'My competitive programming archive since 2017: Codeforces, CodeChef, Google Code Jam, LeetCode.',
  },
] as const

export const skills = [
  { group: 'Languages', items: ['Go', 'Python', 'Java', 'C++'] },
  {
    group: 'Architecture',
    items: [
      'Distributed systems',
      'microservices',
      'event-driven architecture',
      'API design',
      'domain modeling',
      'data pipelines',
    ],
  },
  { group: 'Protocols', items: ['REST', 'gRPC', 'WebSocket'] },
  {
    group: 'Data',
    items: ['Azure SQL', 'MySQL', 'Cassandra', 'Redis', 'Azure Blob Storage'],
  },
  { group: 'Messaging', items: ['Kafka', 'RabbitMQ', 'ActiveMQ'] },
  { group: 'Infrastructure', items: ['Kubernetes', 'Docker', 'Terraform', 'ArgoCD'] },
  {
    group: 'Observability',
    items: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Splunk', 'Sentry', 'Opsgenie'],
  },
  { group: 'CI/CD', items: ['GitHub Actions', 'Jenkins', 'TeamCity'] },
  {
    group: 'AI',
    items: [
      'ML-backed features in production',
      'cost, load and latency trade-offs',
      'AI-augmented development',
    ],
  },
] as const

export const honors = [
  { year: '2017', body: 'Vietnam Informatics Olympiad, First Prize' },
  { year: '2017', body: 'ACM-ICPC, Vietnam National rank 72, Asia HCMC Regional rank 46' },
  { year: '2016', body: 'ACM-ICPC, Vietnam National rank 19, Asia Nha Trang Regional rank 38' },
  { year: '2014', body: 'Vietnam Informatics Olympiad, Honorable Mention' },
  { year: '2011', body: 'Vietnam National Young Informatics Contest, Second Prize' },
] as const

export const community = [
  { period: '2019 – Oct 2020', body: 'Founder, Bach Khoa Algorithms Club' },
  { period: 'Oct – Dec 2018', body: 'Coach, HCMUT Olympiad in Informatics team' },
] as const

export const education = {
  school: 'Ho Chi Minh City University of Technology (HCMUT)',
  degree: 'B.Sc. Computer Science',
  period: '2014 – 2020',
} as const
