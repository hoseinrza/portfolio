export type ProjectChart = {
  title: string
  unit: string
  note?: string
  series: { name: string; values: { label: string; value: number }[] }[]
}

export type Project = {
  slug: string
  title: string
  category: string
  year: string
  tagline: string
  description: string
  stack: string[]
  highlights: string[]
  metrics?: { value: string; label: string }[]
  github: string
  demo?: string
  license?: string
  chart?: ProjectChart
  pipeline?: { title: string; steps: string[] }
  links?: { label: string; href: string }[]
  detail: {
    overview: string
    problem: string
    architecture: string
    challenges: string
    results: string
  }
}

export const projects: Project[] = [
  {
    slug: 'molecular-intelligence',
    title: 'Molecular Intelligence',
    category: 'Computational Chemistry',
    year: '2026',
    tagline: 'Rust-first molecular machine learning on QM9',
    description:
      'A modular Rust workspace that predicts HOMO, LUMO and the HOMO–LUMO gap from molecular structure — from raw QM9 records to trained models and reproducible benchmark reports.',
    stack: ['Rust', 'Burn', 'QM9', 'MLP', 'Cargo workspace'],
    highlights: ['Full pipeline in Rust', 'Seeded splits', 'Provenance in every report'],
    metrics: [
      { value: '0.199 eV', label: 'Best HOMO MAE' },
      { value: '0.261 eV', label: 'Best LUMO MAE' },
      { value: '0.323 eV', label: 'Best gap MAE' },
    ],
    github: 'https://github.com/hoseinrza/Molecular-Intelligence',
    license: 'MIT',
    chart: {
      title: 'QM9 test MAE in eV — lower is better',
      unit: 'eV · lower is better',
      note: 'Baseline: plain SGD. Best: tuned descriptor-v2 sweep with batch-1 Adam and cosine annealing. Values from the committed benchmark reports.',
      series: [
        {
          name: 'Baseline (SGD)',
          values: [
            { label: 'HOMO', value: 0.256 },
            { label: 'LUMO', value: 0.342 },
            { label: 'Gap', value: 0.415 },
          ],
        },
        {
          name: 'Best (descriptor-v2)',
          values: [
            { label: 'HOMO', value: 0.1991 },
            { label: 'LUMO', value: 0.2612 },
            { label: 'Gap', value: 0.3232 },
          ],
        },
      ],
    },
    pipeline: {
      title: 'Pipeline — raw QM9 to benchmark report',
      steps: [
        'Parse raw QM9 files, Hartree → eV conversion',
        'Validate dataset, drop uncharacterized molecules',
        'Seeded Fisher–Yates 80 / 10 / 10 split',
        'Descriptors + z-score fit on training subset only',
        'Train MLP with Burn Flex CPU autodiff',
        'Write JSON + Markdown benchmark report with provenance',
      ],
    },
    links: [
      {
        label: 'Benchmark reports',
        href: 'https://github.com/hoseinrza/Molecular-Intelligence/tree/main/benchmarks',
      },
    ],
    detail: {
      overview:
        'A modular, Rust-first framework for computational chemistry and molecular machine learning. The project covers the full path from molecular representation to trained models and scientific evaluation, with a first research focus on molecular property prediction: HOMO, LUMO and the HOMO–LUMO gap. The pipeline has produced measured results on QM9 across a workspace of focused crates.',
      problem:
        'Molecular machine learning is dominated by Python notebooks where experiments are hard to reproduce. The goal was a typed, modular pipeline where every run is traceable: split seed, schema layout, hyperparameters and timings all end up in the report next to the numbers.',
      architecture:
        'The workspace separates responsibilities: mi-io parses raw QM9 files with explicit Hartree→eV conversion and uncharacterized.txt exclusions; mi-data validates the dataset; a seeded Fisher–Yates split gives an 80/10/10 division; mi-featurization computes descriptors and fits z-score scaling on the training subset only; mi-models trains an MLP with Burn Flex CPU autodiff; mi-training adds SGD with momentum, Adam and constant/exponential/cosine learning-rate schedules; mi-evaluation reports MAE, RMSE and R² in electronvolts; mi-benchmark runs the whole procedure as a binary and writes JSON and Markdown reports.',
      challenges:
        'Comparable runs across optimizers and descriptor versions. Checkpoint selection is validation-based, the scaler only ever sees training data, and every benchmark keeps its provenance. One scientific caveat is documented instead of hidden: QM9 labels are B3LYP DFT values, not GW or experimental observables.',
      results:
        'The plain-SGD baseline reaches test MAE of 0.256 / 0.342 / 0.415 eV for HOMO / LUMO / gap. Batch-1 Adam with cosine annealing improves on it, and the tuned descriptor-v2 sweep sets the current best at 0.1991 / 0.2612 / 0.3232 eV. Each run is committed under benchmarks/ as a report.',
    },
  },
  {
    slug: 'atomistic-pinn-lab',
    title: 'Atomistic PINN Lab',
    category: 'Scientific ML',
    year: '2026',
    tagline: 'A verification-first reproduction of a physics-informed bond-order potential',
    description:
      'A Python framework that reproduces the physics-informed neural network bond-order potential for aluminium (Purja Pun et al., Nature Communications 2019). A small network predicts the eight parameters of an analytical potential, so extrapolation stays physics-guided.',
    stack: ['Python', 'NumPy', 'SciPy', 'ASE', 'pytest', 'PINN'],
    highlights: ['206 automated tests', 'Two independent force checks', 'Seeded molecular dynamics'],
    metrics: [
      { value: '206', label: 'Automated tests' },
      { value: '7.6e-8 eV/Å', label: 'FD vs autograd force agreement' },
      { value: '6.5e-8', label: 'Relative NVE drift over 1 ps' },
    ],
    github: 'https://github.com/hoseinrza/Atomistic-Intelligence-Lab',
    license: 'MIT',
    pipeline: {
      title: 'Pipeline — descriptors to molecular dynamics',
      steps: [
        '60-D Legendre / Gaussian descriptors (Eqs. 3–5)',
        'Neighbor lists with full periodic boundaries',
        'PINN 60×15×15×8 predicts eight BOP parameters',
        'Analytical bond-order potential energy (Eqs. 6–12)',
        'Forces computed twice: finite difference vs autograd',
        'Seeded MD (NVE / Langevin NVT) with extrapolation guard',
      ],
    },
    links: [
      { label: 'Test suite', href: 'https://github.com/hoseinrza/Atomistic-Intelligence-Lab/tree/main/tests' },
      { label: 'Paper (Nat. Commun. 2019)', href: 'https://doi.org/10.1038/s41467-019-10030-5' },
    ],
    detail: {
      overview:
        'A research-grade reproduction of the PINN bond-order potential from Purja Pun, Batra, Ramprasad and Mishin (Nature Communications 10, 2339, 2019). The core idea is physics in the loop: local descriptors G_i map to eight analytical potential parameters p_i, and energy follows from the bond-order potential — not from direct regression of energy onto geometry.',
      problem:
        'Conventional neural network potentials regress energy directly from local geometry and can fail when they leave the training distribution. With a physics-informed design, the network only predicts parameters of a physically grounded analytical form. The task was to implement the paper’s Methods section as verified code, with no fabricated reference values.',
      architecture:
        'The codebase follows the paper: 60-dimensional Legendre/Gaussian descriptors (Eqs. 3–5), neighbor lists with full periodic boundary conditions, the analytical bond-order potential with eight network-predicted parameters (Eqs. 6–12), a 60×15×15×8 PINN and a 60×16×16×1 baseline, DFP optimization with seeded restarts, a 10-fold cross-validation driver, and seeded molecular dynamics (NVE and Langevin NVT) with an extrapolation guard on every logged frame.',
      challenges:
        'Verification came before results. The BOP physics layer must match an independently written reference transcription at rtol 1e-9 across five structure types — that test caught a real bug (an a instead of a² in Eq. 8) before any result existed. Full-pipeline forces are computed two ways, finite differences and autograd, and must agree.',
      results:
        '206 automated tests in three pytest classes (unit, integration, scientific validation), plus ruff and mypy gates on every commit. Finite-difference and autograd forces agree to 7.6e-8 eV/Å. The committed 32-atom NVE example shows 6.5e-8 relative energy drift over 1 ps, and Langevin NVT is bit-exactly reproducible.',
    },
  },
  {
    slug: 'woocommerce-telegram-price-bot',
    title: 'WooCommerce Telegram Price Bot',
    category: 'Backend',
    year: '2026',
    tagline: 'Real-time price tracking that never touches the hot path',
    description:
      'A central Node.js backend polls WooCommerce, caches state in Redis and PostgreSQL, detects price changes, and updates existing Telegram messages in place.',
    stack: ['Node.js', 'Redis', 'PostgreSQL', 'Telegram Bot API', 'WooCommerce REST API'],
    highlights: ['Redis distributed lock', 'Edit-in-place updates', 'Zero work on no-change'],
    metrics: [
      { value: '60 s', label: 'Sync interval' },
      { value: '1', label: 'WooCommerce request per product' },
      { value: '0', label: 'DB writes when nothing changed' },
    ],
    github: 'https://github.com/hoseinrza/woocommerce-telegram-price-bot',
    pipeline: {
      title: 'Sync cycle — every 60 seconds',
      steps: [
        'Scheduler triggers the price worker',
        'Redis lock: SET price-sync:lock NX EX 55',
        'Load distinct tracked products with active subscriptions',
        'Fetch from WooCommerce with include filter and pagination',
        'Compare old and new price and stock',
        'Changed → PostgreSQL update, history row, Redis refresh',
        'Edit Telegram messages in place; idle cycle does nothing',
      ],
    },
    detail: {
      overview:
        'Real-time WooCommerce price tracking with Telegram notifications. A central backend polls WooCommerce on a schedule, keeps state in Redis and PostgreSQL, detects price changes and updates existing Telegram messages in place with editMessageText. Telegram never queries WooCommerce, and no user triggers a WooCommerce request on the hot path.',
      problem:
        'Price-drop channels on Telegram are usually small scripts that spam a new message for every change and die under restarts or duplicate instances. This system keeps one source of truth, avoids repeated network calls, and edits messages instead of flooding chats.',
      architecture:
        'Every 60 seconds a scheduler triggers the price worker. The worker takes a Redis distributed lock (SET price-sync:lock NX EX 55) so only one instance runs a cycle. It loads only the distinct products that have at least one active subscription, fetches them from WooCommerce in as few requests as possible with the include filter and pagination, and compares old and new price and stock. If nothing changed, there is no DB write, no history row and no Telegram call. If the price changed, it updates PostgreSQL, inserts a price_history row, refreshes the Redis cache, and edits every Telegram message showing that product.',
      challenges:
        'Multiple worker instances could double-notify or race each other; the Redis lock and PostgreSQL as the source of truth settle that. The lookup path is designed so that tracked products are read once per cycle regardless of how many users subscribe to them.',
      results:
        'One WooCommerce request per product per cycle, whichever number of users track it; in-place message edits keep chats clean; and the scheduler does no database writes or API calls in an idle cycle.',
    },
  },
  {
    slug: 'ps-pasha-store',
    title: 'PS Pasha Store',
    category: 'Backend',
    year: '2026',
    tagline: 'A Persian storefront with a Rust backend',
    description:
      'An e-commerce store built as two services: a Rust API backend and a Next.js storefront, both in the Ofogh repository.',
    stack: ['Rust', 'Tokio', 'SQLite', 'laravel-rust', 'Next.js', 'TypeScript'],
    highlights: ['Rust API service', 'Next.js frontend', 'Persian UI'],
    github: 'https://github.com/hoseinrza/Ofogh-',
    demo: 'https://demo.pspasha.ir',
    pipeline: {
      title: 'Two services, one HTTP contract',
      steps: [
        'Next.js storefront on port 3200 (Persian UI)',
        'HTTP JSON boundary between the two services',
        'Rust API service on port 8000 (edition 2024)',
        'laravel-rust + SQLite, Tokio, tracing, mimalloc',
      ],
    },
    detail: {
      overview:
        'PS Pasha is a Persian online store. The repository holds two parts: backend, a Rust service that listens on port 8000, and ps-pasha, a Next.js storefront on port 3200 that talks to it over HTTP.',
      problem:
        'The store needed a fast, typed API layer without the usual PHP runtime, while keeping a familiar Laravel-style backend structure so the code is easy to read and extend.',
      architecture:
        'The backend is written in Rust (edition 2024) on the laravel-rust framework with its SQLite database feature. It uses Tokio for async I/O, reqwest for JSON HTTP calls, sha2 and hex for hashing, thiserror for typed errors, tracing for structured logs, and mimalloc as the allocator. The Next.js frontend renders the Persian storefront and calls the API.',
      challenges:
        'Pairing a Rust API with a JS storefront means two runtimes to keep in sync. The split is kept explicit: fixed ports, a clear HTTP boundary, and shared data contracts instead of shared code.',
      results:
        'A running store with a public demo at demo.pspasha.ir, and a Rust backend that compiles to a single native binary.',
    },
  },
  {
    slug: 'shoptelgram',
    title: 'ShopTelgram',
    category: 'Serverless Backend',
    year: '2026',
    tagline: 'A full Telegram shop with no database server',
    description:
      'A production-ready Telegram shop bot on Cloudflare Workers with Cloudflare KV as the only persistence layer — cart, orders, support and a full admin panel in Persian.',
    stack: ['Cloudflare Workers', 'TypeScript', 'Cloudflare KV', 'Telegram Bot API'],
    highlights: ['Serverless', 'No dedicated database', 'Full admin panel', 'MIT licensed'],
    github: 'https://github.com/hoseinrza/shoptelgram',
    license: 'MIT',
    pipeline: {
      title: 'Request path — no server, no database',
      steps: [
        'Telegram Bot API update',
        'Cloudflare Worker handles bot logic (TypeScript)',
        'Cloudflare KV stores cart, orders and admin state',
        'Reply in place or render the Persian admin panel',
      ],
    },
    detail: {
      overview:
        'A complete e-commerce experience built entirely inside a Telegram bot: product browsing by category, cart, order placement and tracking, customer support, and a full admin panel for managing products, orders, sales stats and broadcasts — all in Persian.',
      problem:
        'Small Persian-speaking merchants want to sell through Telegram, where their customers already are, without paying for servers or maintaining a database. The goal was a shop that runs essentially for free and needs no backend infrastructure to operate.',
      architecture:
        'Cloudflare Workers are the compute layer and Cloudflare KV is the only persistence layer. Bot logic, cart and order state, and the admin panel all read and write through KV, so the whole system stays serverless and near zero cost on Cloudflare’s free tier.',
      challenges:
        'Modelling a shopping cart, an order lifecycle and an admin panel’s CRUD operations on top of a key-value store instead of a relational database forces careful key design to keep lookups fast and consistent.',
      results:
        'A working, MIT-licensed bot that covers the full merchant and customer flow and can be deployed by anyone on Cloudflare’s free tier.',
    },
  },
  {
    slug: 'seo-agent',
    title: 'SEO Agent',
    category: 'Python Tooling',
    year: '2025',
    tagline: 'An agent fleet with a keyword bank enforced by code',
    description:
      'A Python tooling system for SEO work: a manager agent, eighteen specialist sub-agents, and seodb — a standard-library-only keyword-bank CLI whose data rules are enforced by tests, not suggestions.',
    stack: ['Python', 'CSV data store', 'CLI', 'Agent workflows', 'pytest'],
    highlights: ['19 agents', 'Standard-library CLI', 'Rules enforced by tests'],
    github: 'https://github.com/hoseinrza/SEO-Agent',
    license: 'MIT',
    pipeline: {
      title: 'How the workflow runs',
      steps: [
        'Manager agent owns a six-step workflow',
        '18 specialist sub-agents: audit, keywords, content, fixes',
        'seodb CLI on the Python standard library',
        'One CSV keyword bank per project under projects/',
        'Rules and similarity benchmark enforced by pytest',
        'Missing data reported as source: needed, never guessed',
      ],
    },
    detail: {
      overview:
        'An SEO management system where the process lives in code. A manager agent owns a six-step workflow, eighteen specialist sub-agents handle audit, keywords, competition, performance, accessibility, content and fixes, and a keyword bank CLI (seodb) stores project data in CSV files.',
      problem:
        'SEO recommendations are usually prose advice with no state. This project makes the workflow stateful and auditable: the keyword bank has an explicit schema, and its rules run as tests so agents cannot silently bend them.',
      architecture:
        'The repository holds .claude/agents (19 agents), shared skills with audit method and database schema, scripts/seodb.py built on the Python standard library, one independent keyword bank per project under projects/, and tests for the database rules and a similarity-detection benchmark. pyproject.toml installs seodb as a command-line tool.',
      challenges:
        'Keeping agents honest. The hard rule is no fabricated data: the tool does not connect to Search Console, GA4 or rank trackers, so search volume, difficulty, CPC and position come only from the user. An empty column means “no data yet” and is reported as source: needed instead of being filled with a guess.',
      results:
        'A reusable skeleton where every project gets its own keyword bank, audit rules and tests, and agents report exactly what they could not check.',
    },
  },
]
