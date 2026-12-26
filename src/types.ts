export interface TechOption {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'auth' | 'ai' | 'deploy';
  icon: string;
  badge?: string;
  description: string;
  popularity: number;
}

export interface StackConfig {
  projectName: string;
  frontend: string;
  backend: string;
  database: string;
  auth: string;
  ai: string;
  deploy: string;
  includeTests: boolean;
  includeDocker: boolean;
  includeCiCd: boolean;
  typescript: boolean;
  packageManager: 'npm' | 'pnpm' | 'bun' | 'yarn';
}

export interface TemplateItem {
  id: string;
  title: string;
  tagline: string;
  category: 'ai' | 'saas' | 'microservices' | 'mobile' | 'realtime' | 'ecommerce';
  stars: number;
  spawnsCount: number;
  featured?: boolean;
  author: {
    name: string;
    avatar: string;
    badge: string;
  };
  stack: {
    frontend: string;
    backend: string;
    database: string;
    ai?: string;
  };
  tags: string[];
  description: string;
  spawnTimeSeconds: number;
  demoUrl?: string;
}

export interface TerminalLog {
  type: 'info' | 'success' | 'warn' | 'error' | 'command' | 'output' | 'system';
  text: string;
  timestamp?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary' | 'outline';
}
