export type ExperienceItem = {
  year: string
  role: string
  context: string
  points: string[]
  tech: string[]
  current?: boolean
}

export const experience: ExperienceItem[] = [
  {
    year: '2026 — now',
    role: 'PHP / Backend Developer',
    context: 'Tamland — EdTech',
    current: true,
    points: [
      'Develop and maintain custom WordPress and WooCommerce functionality',
      'Build reusable Elementor components and REST API endpoints',
      'Implement role-based workflows and administrative tools',
      'Investigate database queries and performance in data-intensive features',
      'Integrate platform components while preserving existing business logic',
    ],
    tech: ['PHP', 'WordPress', 'WooCommerce', 'MySQL', 'REST APIs', 'JavaScript'],
  },
  {
    year: '2026',
    role: 'Computational chemistry & scientific ML research',
    context: 'Independent research projects',
    points: [
      'Built Molecular Intelligence: a Rust workspace for HOMO, LUMO and gap prediction on QM9',
      'Built Atomistic PINN Lab: a verification-first PINN bond-order potential for aluminium',
      'Kept every benchmark reproducible: seeded splits, pinned schemas, provenance reports',
    ],
    tech: ['Rust', 'Burn', 'Python', 'SciPy', 'ASE', 'pytest', 'QM9'],
  },
  {
    year: '2025',
    role: 'Backend services & automation',
    context: 'Independent / freelance',
    points: [
      'Built a Node.js price-tracking backend with Redis locks and PostgreSQL history',
      'Built serverless services on Cloudflare Workers with KV as the only store',
      'Shipped WooCommerce plugins for parcel dispatch, duplicate accounts and admin profiling',
    ],
    tech: ['Node.js', 'Redis', 'PostgreSQL', 'Cloudflare Workers', 'TypeScript'],
  },
  {
    year: '2024',
    role: 'Python backends & data-heavy systems',
    context: 'Independent projects',
    points: [
      'Designed filtering systems and structured data architectures for archive and exam tools',
      'Built REST APIs and integrations with Django and Python',
      'Built browser tooling for medical-genetics pedigree notation',
    ],
    tech: ['Python', 'Django', 'REST APIs', 'JavaScript', 'System design'],
  },
  {
    year: '2021 — 2023',
    role: 'Foundations: web platforms to backend',
    context: 'Self-taught',
    points: [
      'Started with HTML, CSS and JavaScript; moved into PHP and WordPress',
      'Built production websites, custom plugins and reusable UI components',
      'Began the BSc in Chemistry that now shapes the research work',
    ],
    tech: ['JavaScript', 'PHP', 'WordPress', 'MySQL'],
  },
]
