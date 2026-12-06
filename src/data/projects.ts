export type ProjectLink = {
  label: string;
  href: string;
  kind: 'source' | 'package' | 'live' | 'evidence';
};

export type UsageStep = {
  text: string;
  command: string;
};

export type FlowStep = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  title: string;
  status: string;
  category: string;
  summary: string;
  whatItIs: string;
  problem: string;
  system: string;
  proof: string[];
  decisions: string[];
  tradeoffs: string[];
  stack: string[];
  flow?: FlowStep[];
  usage?: UsageStep[];
  links: ProjectLink[];
};

export type SupportingWork = {
  title: string;
  status: string;
  summary: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: 'kalia',
    title: 'KALIA',
    status: 'Open release',
    category: 'Language models',
    summary:
      'A 58M-parameter language model trained from scratch on free Kaggle GPUs, with every experiment pre-registered and every incident published.',
    whatItIs:
      'A 58M-parameter language model trained from scratch on free Kaggle GPUs. The weights, training logs, and pre-registered experiments are public.',
    problem:
      'Training a language model usually means renting GPUs or fine-tuning someone else\'s weights. I wanted an artifact where every weight, every byte of data, and every decision was mine, and a process that could be audited rather than taken on trust.',
    system:
      'A decoder-only transformer with a resumable DDP trainer that survives Kaggle\'s 8.5-hour session caps by syncing checkpoints to the HuggingFace Hub, plus a licence-filtered tokenization pipeline, a micro-ablation harness, and an evaluation suite covering held-out loss, bits-per-byte, and zero-shot benchmarks.',
    proof: [
      'Public release: weights, model card, 51 numbered decisions, 24 incidents, and hash-anchored pre-registrations.',
      'v0.2.0 reached 2.8248 held-out loss and 0.9244 bits-per-byte, 0.2285 nats better than v0.1.2 on the same rebuilt yardstick.',
      'A pre-registered architecture win inverted at two fresh seeds; the 58M seed spread is 0.2892 nats, and the negative result is published.',
    ],
    decisions: [
      'Screen every recipe change at 30M parameters before spending full-run quota on it.',
      'Enforce promotion thresholds even against our own best result: Muon+ won 7 of 7 checkpoints and still did not ship at 0.015 nats below the bar.',
    ],
    tradeoffs: [
      'A 58M storyteller, not an assistant: no instruction following, weak factual recall, and entity drift over long outputs.',
      'Training stopped at 73% of the cosine schedule when the weekly quota ran out; the plateau and the stop are documented rather than hidden.',
    ],
    stack: ['Python', 'PyTorch', 'Muon', 'tiktoken', 'Kaggle T4 x2', 'HuggingFace Hub'],
    flow: [
      { label: 'Corpus', detail: 'Licence-filtered tokenization into memory-mapped shards.' },
      { label: 'Pretrain', detail: 'Resumable DDP sessions with checkpoint sync and pre-registered stopping rules.' },
      { label: 'Evaluate', detail: 'Held-out loss, bits-per-byte, and zero-shot benchmarks on every candidate.' },
      { label: 'Release', detail: 'Weights and model card on HuggingFace; decisions and incidents in the repository.' },
    ],
    usage: [
      {
        text: 'Generate text from the downloaded checkpoint:',
        command:
          'python sample.py --ckpt <path-to-checkpoint> --prompt "Once upon a time"',
      },
    ],
    links: [
      { label: 'Source', href: 'https://github.com/subhajitlucky/kalia', kind: 'source' },
      { label: 'KALIA console', href: '/kalia', kind: 'evidence' },
      {
        label: 'Current public base v0.3.1',
        href: 'https://huggingface.co/kalia-lm/kalia-v031',
        kind: 'live',
      },
      {
        label: 'v0.1.2 weights and model card',
        href: 'https://huggingface.co/kalia-lm/kalia-v012',
        kind: 'live',
      },
      {
        label: 'Build log',
        href: '/writing/kalia-build-log',
        kind: 'evidence',
      },
      {
        label: 'Pre-registration ledger',
        href: 'https://github.com/subhajitlucky/kalia/blob/main/docs/preregistrations/LEDGER.md',
        kind: 'evidence',
      },
    ],
  },

  {
    slug: 'codebase-doctor',
    title: 'Codebase Doctor',
    status: 'Published CLI',
    category: 'Developer tooling',
    summary:
      'A CLI that audits a repository and reports deterministic findings as text, JSON, or SARIF. Works with or without a model in the loop.',
    whatItIs:
      'A CLI that scans a repository for leaked secrets, vulnerable dependencies, unsafe Postgres RLS, and broken CI. It prints a readable report or SARIF for GitHub code scanning.',
    problem:
      'Repository reviews often depend on opaque model judgment, scattered linters, and one-off commands. That makes coverage difficult to inspect and results difficult to reproduce.',
    system:
      'A TypeScript CLI inventories repositories, builds a bounded multi-language source graph, and scans secrets, dependencies, workflows, RLS, and accessibility. Coverage limits are reported per domain; validation and live database access require separate permission.',
    proof: [
      '17/17 seeded benchmark cases, 100% rule recall, zero medium+ false positives; 11/11 red-team mutants caught, 7/7 controls clean.',
      'A 100-repo field study found at least one high-severity finding in 23% of agent-configured repositories; 10% had a broken import target.',
      'Emits schema-versioned text, JSON, and SARIF with stable fingerprints, and reports coverage limits on every run.',
    ],
    decisions: [
      'Treat skipped or unsupported analysis as visible state instead of a clean result.',
      'Use stable fingerprints so baselines distinguish new, unchanged, and resolved findings.',
    ],
    tradeoffs: [
      'Built-in semantic coverage is intentionally narrower than the long-term product map.',
      'Approved child commands can execute repository-owned tooling, so permission remains explicit.',
    ],
    stack: ['TypeScript', 'Node.js', 'Vitest', 'PostgreSQL', 'SARIF', 'GitHub Actions'],
    usage: [
      { text: 'Run a sample audit on a disposable fixture:', command: 'npx -y codebase-doctor demo' },
      { text: 'Audit the current repository:', command: 'npx -y codebase-doctor audit .' },
    ],
    links: [
      { label: 'Source', href: 'https://github.com/subhajitlucky/codebase-doctor', kind: 'source' },
      { label: 'npm package', href: 'https://www.npmjs.com/package/codebase-doctor', kind: 'package' },
      {
        label: 'Architecture',
        href: 'https://github.com/subhajitlucky/codebase-doctor/blob/main/docs/architecture.md',
        kind: 'evidence',
      },
      {
        label: 'Deep dive',
        href: '/writing/what-breaks-if-i-change-this-file',
        kind: 'evidence',
      },
    ],
  },

  {
    slug: 'rls-doctor',
    title: 'RLS Doctor',
    status: 'Published CLI',
    category: 'Database security',
    summary:
      'A read-only Postgres and Supabase RLS auditor. Reports policy, role, and grant risks from catalog metadata without touching data.',
    whatItIs:
      'A read-only Postgres and Supabase auditor. It finds RLS policies, roles, and grants that can expose rows across tenants without changing your database.',
    problem:
      'Small policy mistakes can expose rows through disabled RLS, broad roles, missing write checks, or overlooked privilege paths. Normal application tests rarely explain the catalog state behind those failures.',
    system:
      'The CLI reads PostgreSQL catalog metadata, models policies, roles, memberships, and grants together, and reports structural risks. A read-only probe impersonates app roles in a rolled-back transaction; shadow, prove, and fix add disposable-world verification and repair.',
    proof: [
      'A static audit of 60 open-source Supabase repos found at least one high or critical RLS pattern in 63%; median RLS Score 38/100.',
      'Probe mode impersonates application roles in rolled-back transactions to prove cross-tenant reads without changing data.',
      'Published on npm with install-free npx usage, stable JSON, and CI coverage.',
    ],
    decisions: [
      'Analyze policy composition and reachable roles instead of counting policies in isolation.',
      'Keep suggested remediation conservative because ownership and tenant models vary.',
    ],
    tradeoffs: [
      'Catalog inspection cannot prove application-level authorization behavior.',
      'Hosted platform settings, views, and functions require separate review.',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Supabase RLS', 'Vitest', 'GitHub Actions'],
    usage: [
      { text: 'Prove a leak on a disposable Postgres instance:', command: 'npx rls-doctor demo' },
      { text: 'Audit the database in DATABASE_URL or SUPABASE_DB_URL:', command: 'npx rls-doctor check' },
    ],
    links: [
      { label: 'Source', href: 'https://github.com/subhajitlucky/rls-doctor', kind: 'source' },
      { label: 'npm package', href: 'https://www.npmjs.com/package/rls-doctor', kind: 'package' },
      {
        label: 'Analyzer',
        href: 'https://github.com/subhajitlucky/rls-doctor/blob/main/src/audit/analyzer.ts',
        kind: 'evidence',
      },
      {
        label: 'Deep dive',
        href: '/writing/five-postgres-rls-mistakes',
        kind: 'evidence',
      },
    ],
  },

  {
    slug: 'tarka-sabha',
    title: 'Tarka Sabha',
    status: 'Live',
    category: 'Decision evidence',
    summary:
      'Extracts code decisions with cited snapshots, constrains the model to evidence, and publishes a diligence dossier.',
    whatItIs:
      'A decision evidence workspace. Teams ingest a public repository, review model-proposed candidates, confirm what the evidence supports, and publish a versioned diligence dossier.',
    problem:
      'A frontier model can generate a plausible diligence summary. A buyer still needs a reproducible record of what was examined, which claims have source evidence, what contradicts them, and who approved the conclusion.',
    system:
      'A Next.js App Router application with PostgreSQL and Prisma. It ingests public GitHub sources into immutable snapshots, proposes candidate decisions from bounded snapshots with an optional focus, requires verbatim snapshot citations, and records human confirmations, approvals, and outcomes. Versioned dossiers include evidence appendices and expiring share links.',
    proof: [
      'A 6-call extraction eval across three public repos: 66.7% label recall, 100% accepted citation validity, 0 unsupported claims admitted, and 3/3 refusals.',
      'The model proposes candidates from bounded snapshots; every candidate needs 1–3 cited snapshots, unknown source IDs and uncited candidates are dropped, and a human confirms or rejects each one.',
      'Versioned dossiers ship with evidence appendices, open questions, expiring or revocable share links, and HMAC-signed exports.',
    ],
    decisions: [
      'Make the decision the primary object; the model is a candidate generator, not the authority.',
      'Link every evidence item to an immutable source snapshot so path, commit, and hash cannot drift.',
      'Require a verbatim snapshot quote and drop paraphrases before a candidate reaches review.',
    ],
    tradeoffs: [
      'Ingestion currently targets public GitHub repositories; private-repo and data-room workflows need more setup.',
      'Extraction is bounded by snapshot coverage; it cannot prove runtime behavior or code that was not ingested.',
      'The public eval is 18 labeled decisions; recall is directional, not a production guarantee.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'Tailwind CSS'],
    flow: [
      { label: 'Ingest', detail: 'Snapshot a public GitHub repository, its commits, pull requests, and issues.' },
      { label: 'Extract', detail: 'Propose candidate decisions from bounded snapshots; each must cite a source.' },
      { label: 'Confirm', detail: 'A human confirms or rejects each candidate, records approvals, and scores decision debt.' },
      { label: 'Publish', detail: 'Generate a versioned dossier and share a redacted, expiring link.' },
    ],
    links: [
      { label: 'Live', href: 'https://tarkasabha.vercel.app', kind: 'live' },
      {
        label: 'Sample dossier',
        href: 'https://tarkasabha.vercel.app/diligence',
        kind: 'evidence',
      },
      {
        label: 'Benchmark',
        href: 'https://tarkasabha.vercel.app/benchmark',
        kind: 'evidence',
      },
      { label: 'Source', href: 'https://github.com/subhajitlucky/tarkaSabha', kind: 'source' },
    ],
  },
];

const supportingCaseStudies: Project[] = [
  {
    slug: 'campushelper',
    title: 'CampusHelper',
    status: 'Live',
    category: 'Full-stack product',
    summary: 'A campus lost-and-found platform with photo reports, search, claims, and moderation.',
    whatItIs:
      'Students can post lost or found items, search reports, and coordinate a handover. Administrators can review reports and manage listings.',
    problem:
      'Campus chat groups make it easy to post a lost item, but old reports are hard to find and ownership claims are hard to track.',
    system:
      'Next.js handles public search and signed-in reports. Google sign-in runs through NextAuth, Prisma connects to PostgreSQL on Supabase, and Vercel Blob stores uploaded photos.',
    decisions: [
      'Keep search public and require sign-in for posting and claims.',
      'Validate submitted data on the server and use PostgreSQL row-level policies for application records.',
    ],
    proof: [
      'The live site exposes searchable reports and shows how reporting, matching, and verified handover fit together.',
      'The repository includes unit tests and PostgreSQL-backed integration tests for admin routes.',
    ],
    tradeoffs: [
      'The integration tests require a configured PostgreSQL database and skip when DATABASE_URL is unset.',
      'The non-admin item and claim APIs do not have the same database-backed test coverage.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'Vercel Blob'],
    links: [
      { label: 'Live', href: 'https://campushelper.vercel.app', kind: 'live' },
      { label: 'Source', href: 'https://github.com/subhajitlucky/campushelper', kind: 'source' },
    ],
  },
  {
    slug: 'cscosmos',
    title: 'CSCosmos',
    status: 'Live',
    category: 'Learning systems',
    summary:
      'A searchable computer-science learning hub with native interactive topic modules.',
    whatItIs:
      'A learning hub that organizes computer science into searchable domains and interactive lessons, with planned modules marked in the catalog.',
    problem:
      'Standalone computer-science demos can explain a concept well, but learners need a way to find related topics and follow a path through them.',
    system:
      'A typed topic catalog drives domain pages, search, topic status, and statically generated routes. Interactive engines run inside the same Next.js application.',
    decisions: [
      'Use one typed catalog for navigation, search, and route generation.',
      'Distinguish live modules from planned topics in the catalog.',
    ],
    proof: [
      'The live site offers domain browsing, topic search, and interactive lessons.',
      'The repository includes Playwright smoke tests against a production build.',
    ],
    tradeoffs: [
      'Planned topics are visible before their interactive modules are ready.',
      'Native engines share a deployment pipeline and add to the code maintained in the main application.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Static generation', 'Vercel'],
    links: [
      { label: 'Live', href: 'https://cscosmos.vercel.app', kind: 'live' },
      { label: 'Source', href: 'https://github.com/subhajitlucky/cscosmos', kind: 'source' },
    ],
  },
];

export const projectCaseStudies = [...projects, ...supportingCaseStudies];

export const supportingWork: SupportingWork[] = [
  ...supportingCaseStudies.map(({ slug, title, status, summary, links }) => ({
    title,
    status,
    summary,
    links: [
      { label: 'Case study', href: `/projects/${slug}` },
      ...links.map(({ label, href }) => ({ label, href })),
    ],
  })),
  {
    title: 'SmritiFlow',
    status: 'Published CLI',
    summary:
      'Repository-memory CLI that generates project maps and handoff artifacts for coding agents.',
    links: [
      { label: 'npm package', href: 'https://www.npmjs.com/package/smritiflow' },
      { label: 'Source', href: 'https://github.com/subhajitlucky/smritiflow' },
    ],
  },
  {
    title: 'ChitraData',
    status: 'Live',
    summary:
      'Local-first chart studio and India map renderer with PNG and PDF export from HD to 8K.',
    links: [
      { label: 'Visit', href: 'https://chitradata.vercel.app' },
      { label: 'Source', href: 'https://github.com/subhajitlucky/chitraData' },
    ],
  },
];

export function getProject(slug: string) {
  return projectCaseStudies.find((project) => project.slug === slug);
}
