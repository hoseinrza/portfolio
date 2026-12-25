export type SkillGroup = {
  category: string
  blurb: string
  items: string[]
  evidence: string
}

export const skills: SkillGroup[] = [
  {
    category: 'Backend',
    blurb: 'Services, APIs and scheduled workers.',
    items: ['Python', 'Django', 'Rust (Tokio)', 'Node.js', 'PHP', 'REST APIs', 'Cloudflare Workers'],
    evidence: 'WooCommerce price bot, PS Pasha Rust backend, ShopTelgram on Workers',
  },
  {
    category: 'Data & Storage',
    blurb: 'Schema design, caching and locking.',
    items: ['PostgreSQL', 'Redis', 'MySQL', 'SQLite', 'Cloudflare KV', 'CSV data stores'],
    evidence: 'PostgreSQL as source of truth + Redis lock and cache; KV-modelled shop data',
  },
  {
    category: 'Scientific Computing',
    blurb: 'Molecular and atomistic modelling in code.',
    items: ['NumPy', 'SciPy', 'ASE', 'Burn (Rust ML)', 'PINNs', 'Molecular dynamics', 'Bond-order potentials', 'QM9 / DFT data'],
    evidence: 'Atomistic PINN Lab, Molecular Intelligence',
  },
  {
    category: 'Verification',
    blurb: 'Evidence that the numbers are right.',
    items: ['pytest', 'ruff', 'mypy', 'Autograd vs finite difference', 'Unit / integration / scientific validation', 'GitHub Actions'],
    evidence: '206 tests, lint and type gates on every commit; force checks to 7.6e-8 eV/Å',
  },
  {
    category: 'Platforms',
    blurb: 'Production systems for real users.',
    items: ['WordPress', 'WooCommerce', 'Custom plugins', 'Elementor components', 'Role-based workflows'],
    evidence: 'Tamland EdTech platform; WooCommerce plugins and REST endpoints',
  },
  {
    category: 'Tooling',
    blurb: 'Day-to-day environment.',
    items: ['Git', 'Linux', 'Docker', 'Cargo workspaces', 'CI/CD'],
    evidence: 'Workspace-based Rust projects with reproducible benchmark reports',
  },
]
