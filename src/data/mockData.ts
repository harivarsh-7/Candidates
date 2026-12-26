import { TechOption, TemplateItem, PricingPlan } from '../types';

export const FRONTEND_OPTIONS: TechOption[] = [
  { id: 'nextjs', name: 'Next.js 15 (App Router)', category: 'frontend', icon: 'Layers', badge: 'Most Popular', description: 'React framework with server actions & streaming', popularity: 98 },
  { id: 'vite-react', name: 'React 19 + Vite 6', category: 'frontend', icon: 'Code2', badge: 'Ultra Fast', description: 'Blazing fast SPA client with Tailwind CSS v4', popularity: 94 },
  { id: 'sveltekit', name: 'SvelteKit 2.0 (Runes)', category: 'frontend', icon: 'Flame', badge: 'Lightweight', description: 'Minimalist reactive runtime with zero bloat', popularity: 88 },
  { id: 'vue-nuxt', name: 'Nuxt 3.12 (Vue 3)', category: 'frontend', icon: 'Globe', description: 'Intuitive full-stack Vue framework', popularity: 85 },
  { id: 'astro', name: 'Astro 4.0 (Islands)', category: 'frontend', icon: 'Sparkles', description: 'Content-driven fast static & dynamic hybrid', popularity: 82 },
  { id: 'remix', name: 'Remix / React Router 7', category: 'frontend', icon: 'Repeat', description: 'Web standards first full-stack React framework', popularity: 79 },
];

export const BACKEND_OPTIONS: TechOption[] = [
  { id: 'fastapi', name: 'Python FastAPI + Pydantic', category: 'backend', icon: 'Cpu', badge: 'AI Favorite', description: 'High performance async Python REST/WebSocket API', popularity: 96 },
  { id: 'node-express', name: 'Node.js + Express (TS)', category: 'backend', icon: 'Server', badge: 'Battle Tested', description: 'Standard Node TypeScript microservice layer', popularity: 92 },
  { id: 'go-gin', name: 'Go 1.23 + Gin & GORM', category: 'backend', icon: 'Zap', badge: 'Ultra Concurrency', description: 'Raw compilation speed and low memory footprint', popularity: 90 },
  { id: 'bun-elysia', name: 'Bun 1.2 + ElysiaJS', category: 'backend', icon: 'Terminal', badge: 'Edge Speed', description: 'End-to-end type safe edge backend runtime', popularity: 87 },
  { id: 'rust-actix', name: 'Rust + Actix Web / Axum', category: 'backend', icon: 'ShieldCheck', description: 'Maximum memory safety and bare-metal throughput', popularity: 84 },
];

export const DATABASE_OPTIONS: TechOption[] = [
  { id: 'postgres-prisma', name: 'PostgreSQL + Prisma ORM', category: 'database', icon: 'Database', badge: 'Standard', description: 'Relational ACID database with typed migrations', popularity: 97 },
  { id: 'supabase', name: 'Supabase (Managed Postgres)', category: 'database', icon: 'Sparkles', badge: 'Cloud DB', description: 'Postgres with auto-generated APIs and real-time', popularity: 95 },
  { id: 'mongodb', name: 'MongoDB Atlas + Mongoose', category: 'database', icon: 'Boxes', description: 'Flexible document store for rapid prototyping', popularity: 86 },
  { id: 'redis-upstash', name: 'Redis / Upstash KV', category: 'database', icon: 'Activity', description: 'In-memory caching, rate-limiting & message queues', popularity: 89 },
  { id: 'sqlite-libsql', name: 'LibSQL / Turso Edge SQLite', category: 'database', icon: 'HardDrive', description: 'Embedded distributed SQLite at the edge', popularity: 83 },
];

export const AUTH_OPTIONS: TechOption[] = [
  { id: 'clerk', name: 'Clerk Auth', category: 'auth', icon: 'Lock', badge: 'Plug & Play', description: 'Modern drop-in authentication and user management', popularity: 96 },
  { id: 'supabase-auth', name: 'Supabase Auth', category: 'auth', icon: 'KeyRound', badge: 'Open Source', description: 'JWT & OAuth sessions natively linked to Postgres', popularity: 91 },
  { id: 'authjs', name: 'Auth.js / NextAuth v5', category: 'auth', icon: 'Shield', description: 'Flexible open source OAuth & credentials engine', popularity: 88 },
  { id: 'lucia', name: 'Lucia / Session Engine', category: 'auth', icon: 'UserCheck', description: 'Self-hosted database session auth with full control', popularity: 84 },
  { id: 'none', name: 'No Auth (Public API)', category: 'auth', icon: 'Unlock', description: 'Skip auth scaffolding for simple tools & scrapers', popularity: 60 },
];

export const AI_OPTIONS: TechOption[] = [
  { id: 'gemini', name: 'Google Gemini 2.5/3 SDK', category: 'ai', icon: 'Sparkles', badge: 'Recommended', description: 'Multimodal vision, function calling & high token window', popularity: 98 },
  { id: 'openai', name: 'OpenAI GPT-4o / Responses', category: 'ai', icon: 'Bot', description: 'Standard AI SDK with streaming tool execution', popularity: 92 },
  { id: 'claude', name: 'Anthropic Claude 3.5 Sonnet', category: 'ai', icon: 'BrainCircuit', description: 'Complex code synthesis and deep reasoning tasks', popularity: 90 },
  { id: 'langchain', name: 'LangChain / LlamaIndex', category: 'ai', icon: 'GitBranch', description: 'RAG retrieval pipeline and vector embedding store', popularity: 85 },
  { id: 'none', name: 'No AI Integration', category: 'ai', icon: 'Code', description: 'Pure application stack without LLM dependencies', popularity: 55 },
];

export const DEPLOY_OPTIONS: TechOption[] = [
  { id: 'docker', name: 'Multi-stage Docker Compose', category: 'deploy', icon: 'Container', badge: 'Portable', description: 'Self-contained containers ready for any VPS or cloud', popularity: 95 },
  { id: 'vercel', name: 'Vercel Edge Platform', category: 'deploy', icon: 'Globe', badge: '1-Click', description: 'Instant global CDN and serverless edge functions', popularity: 94 },
  { id: 'aws', name: 'AWS ECS + CDK / Terraform', category: 'deploy', icon: 'Cloud', description: 'Enterprise cloud infrastructure as code', popularity: 88 },
  { id: 'cloudflare', name: 'Cloudflare Workers & Pages', category: 'deploy', icon: 'Zap', description: 'Sub-millisecond global edge worker deployment', popularity: 89 },
];

export const FEATURED_TEMPLATES: TemplateItem[] = [
  {
    id: 'ai-agent-saas',
    title: 'AI Agent Micro-SaaS Starter',
    tagline: 'Autonomous AI workflow orchestrator with Stripe billing, Clerk auth & Gemini API',
    category: 'ai',
    stars: 3840,
    spawnsCount: 42100,
    featured: true,
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      badge: 'Core Contributor'
    },
    stack: {
      frontend: 'Next.js 15',
      backend: 'FastAPI (Python)',
      database: 'Postgres + pgvector',
      ai: 'Google Gemini 2.5'
    },
    tags: ['AI Agents', 'Stripe', 'Clerk Auth', 'Vector Search', 'Tailwind v4'],
    description: 'Pre-configured SaaS boilerplate with subscription tiers, streaming tool calls, vector embeddings, and modular background task worker queues.',
    spawnTimeSeconds: 1.2
  },
  {
    id: 'fullstack-nexus',
    title: 'Enterprise Next + FastAPI Monorepo',
    tagline: 'Turborepo architecture with typed OpenAPI client generation and Redis queues',
    category: 'saas',
    stars: 2950,
    spawnsCount: 31800,
    featured: true,
    author: {
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      badge: 'Staff Architect'
    },
    stack: {
      frontend: 'React 19 + Vite',
      backend: 'FastAPI + Celery',
      database: 'Supabase Postgres',
      ai: 'OpenAI / Gemini'
    },
    tags: ['Turborepo', 'OpenAPI Specs', 'Redis', 'Docker Compose', 'CI/CD'],
    description: 'Production-ready monorepo with automated Swagger/OpenAPI TypeScript bindings, Docker orchestrations, and GitHub Actions test matrices.',
    spawnTimeSeconds: 1.4
  },
  {
    id: 'go-microservice-cluster',
    title: 'High-Throughput Go Microservice',
    tagline: 'Ultra-low latency Gin REST + gRPC cluster with Prometheus metrics',
    category: 'microservices',
    stars: 2190,
    spawnsCount: 18400,
    author: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      badge: 'DevOps Lead'
    },
    stack: {
      frontend: 'Next.js Admin UI',
      backend: 'Go 1.23 Gin/gRPC',
      database: 'PostgreSQL + Redis',
      ai: 'None'
    },
    tags: ['Go', 'gRPC', 'Prometheus', 'Grafana', 'Kubernetes Helm'],
    description: 'Engineered for 50,000+ req/sec workloads with structured JSON logging, distributed tracing, OpenTelemetry, and health probe endpoints.',
    spawnTimeSeconds: 1.1
  },
  {
    id: 'realtime-collaborative-canvas',
    title: 'Real-time Canvas & Live Sync',
    tagline: 'Multiplayer collaborative infinite canvas with WebSocket CRDTs',
    category: 'realtime',
    stars: 1870,
    spawnsCount: 15200,
    author: {
      name: 'Liam Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      badge: 'Creative Coder'
    },
    stack: {
      frontend: 'SvelteKit 2.0',
      backend: 'Bun + Elysia',
      database: 'LibSQL Edge DB',
      ai: 'Gemini Vision'
    },
    tags: ['WebSockets', 'CRDTs', 'Multiplayer', 'Konva', 'Tailwind'],
    description: 'Instant multi-user cursor tracking, undo/redo stacks, conflict-free replicated data types, and live room matchmaking.',
    spawnTimeSeconds: 1.3
  },
  {
    id: 'mobile-universal-expo',
    title: 'Universal Mobile App (iOS, Android, Web)',
    tagline: 'React Native Expo 52 with NativeWind, Supabase Auth & Offline Cache',
    category: 'mobile',
    stars: 1650,
    spawnsCount: 12900,
    author: {
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
      badge: 'Mobile Specialist'
    },
    stack: {
      frontend: 'Expo React Native',
      backend: 'Node.js Hono',
      database: 'Supabase Database',
      ai: 'Gemini Flash'
    },
    tags: ['Expo 52', 'NativeWind', 'Push Notifications', 'Offline First'],
    description: 'Write once, deploy to Apple App Store, Google Play Store, and web browser with shared TypeScript types and native animations.',
    spawnTimeSeconds: 1.5
  },
  {
    id: 'ecommerce-modern-store',
    title: 'Headless E-Commerce & Stripe Cart',
    tagline: 'Next.js 15 server storefront with instant checkout & Algolia search',
    category: 'ecommerce',
    stars: 1420,
    spawnsCount: 11300,
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
      badge: 'Ecom Architect'
    },
    stack: {
      frontend: 'Next.js 15',
      backend: 'Node.js Express',
      database: 'Postgres + Stripe',
      ai: 'Gemini Product Recs'
    },
    tags: ['Stripe Checkout', 'Algolia Search', 'Cart State', 'SEO Ready'],
    description: 'Ultra fast e-commerce storefront with optimized core web vitals, dynamic discount codes, inventory reservation, and order webhooks.',
    spawnTimeSeconds: 1.4
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'hobby',
    name: 'Hobby Spawner',
    tagline: 'For indie hackers and students building prototypes and side projects.',
    priceMonthly: 0,
    priceAnnual: 0,
    features: [
      'Unlimited CLI Stack Spawning',
      'Access to 40+ Public Boilerplates',
      '3 Active Ephemeral Sandboxes',
      'Standard GitHub & GitLab Exports',
      'Community Discord Support',
      '1GB Cloud Sandbox Storage'
    ],
    ctaText: 'Start Spawning Free',
    ctaVariant: 'outline'
  },
  {
    id: 'pro',
    name: 'Turbo Spawner Pro',
    tagline: 'For professional software engineers and startup builders.',
    priceMonthly: 19,
    priceAnnual: 15,
    popular: true,
    features: [
      'Everything in Hobby +',
      'Unlimited Ephemeral Cloud Sandboxes',
      'Private Custom Stack Blueprints',
      'Pre-configured Gemini 2.5 & OpenAI Keys',
      '1-Click Automated Cloud Deployment',
      'Dedicated Database Branching',
      'Priority Build Queue (Sub-1s Spawns)',
      'Direct Slack/Email Developer Support'
    ],
    ctaText: 'Get Turbo Pro',
    ctaVariant: 'primary'
  },
  {
    id: 'team',
    name: 'Fleet Enterprise',
    tagline: 'For engineering teams standardizing internal templates and governance.',
    priceMonthly: 49,
    priceAnnual: 39,
    features: [
      'Everything in Turbo Pro +',
      'Team Shared Template Registry',
      'SSO & RBAC Permission Controls',
      'Custom VPC & Private Cloud Clusters',
      'Audit Logs & Compliance Policies',
      'Dedicated Solutions Architect',
      '99.99% SLA & Custom Invoicing'
    ],
    ctaText: 'Contact Fleet Sales',
    ctaVariant: 'secondary'
  }
];

export const TESTIMONIALS = [
  {
    name: 'David Zhao',
    role: 'Lead Architect @ HyperScale Labs',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    quote: 'DEVspawn saved our engineering team at least 40 hours of setup on our latest microservice rollout. The Docker Compose + FastAPI + Gemini stack was ready in 1.4 seconds flat.',
    stat: '40 hrs saved/project'
  },
  {
    name: 'Sarah Kim',
    role: 'Founder @ SynthAI Studio',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    quote: 'The warm orange developer UX is so clean and refreshing compared to bloated dashboard tools. We spawn all our hackathon and production MVP projects using DEVspawn CLI.',
    stat: '10x faster shipping'
  },
  {
    name: 'Toby Lindqvist',
    role: 'Staff DevOps Engineer @ NordCloud',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
    quote: 'The Dockerfile optimization and multi-stage builds generated by DEVspawn are cleaner than 95% of manual company setups. Highly recommended for any modern stack.',
    stat: '99.9% clean builds'
  }
];

export const BENCHMARKS = [
  { metric: 'Time to First Running Endpoint', traditional: '25 min', devspawn: '1.4 sec', speedup: '1,070x faster' },
  { metric: 'Docker & Compose Orchestration', traditional: '15 min', devspawn: 'Instant (0.2s)', speedup: 'Automated' },
  { metric: 'AI SDK & Tool Wiring', traditional: '45 min', devspawn: 'Pre-wired (0.5s)', speedup: 'Zero-config' },
  { metric: 'TypeScript & OpenAPI Sync', traditional: '30 min', devspawn: 'Auto-generated', speedup: '100% Typed' },
  { metric: 'Staging Sandbox Provisioning', traditional: '20 min', devspawn: '1.2 sec', speedup: 'Instant preview' },
];

export const FAQ_ITEMS = [
  {
    question: 'What makes DEVspawn different from standard create-react-app or npm create?',
    answer: 'Traditional create scripts only initialize a single framework (e.g. just Vite or just Next.js) without backend, database, auth, AI models, Docker containers, or CI/CD pipelines. DEVspawn scaffolds the entire interconnected ecosystem in one command with end-to-end type safety, working environment variables, and Docker orchestration.'
  },
  {
    question: 'How do I run DEVspawn in my local terminal?',
    answer: 'You can spawn any stack directly using npx or bunx without installing anything globally: `npx devspawn init my-app` or use our interactive web configurator on this page to customize your architecture visually and copy the custom CLI flag.'
  },
  {
    question: 'Can I export to GitHub, GitLab, or download a ZIP?',
    answer: 'Yes! DEVspawn gives you three export methods: directly cloning via Git, running the local terminal command, or downloading a clean, zip-packaged repository containing all source code, Docker configs, and setup documentation.'
  },
  {
    question: 'Does DEVspawn support custom private templates for internal engineering teams?',
    answer: 'Yes, with our Fleet Enterprise and Pro tiers, you can publish private organizational blueprints that enforce your company security rules, internal npm packages, database conventions, and deployment pipelines.'
  },
  {
    question: 'Are there any hidden recurring costs or telemetry locks?',
    answer: 'None. Everything spawned with DEVspawn is 100% standard open-source code belonging entirely to you. No vendor lock-in, no mandatory proprietary SDKs.'
  }
];
