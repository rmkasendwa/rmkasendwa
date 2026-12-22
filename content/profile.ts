import type { Key } from '@/i18n/translate';

export interface Principle {
  number: string;
  title: string;
  copy: string;
}

export interface Capability {
  title: string;
  copy: string;
}

export type Technology = string | { label: Extract<Key, `technology.${string}`> };

export interface Project {
  name: string;
  category: Extract<Key, `projects.category${string}`>;
  description: Extract<Key, `work.${string}`>;
  contribution: Extract<Key, `work.${string}`>;
  technologies: Technology[];
  image?: string;
  imageAlt?: string;
  href?: string;
  featured?: boolean;
}

export interface OpenSourceTool {
  name: string;
  description: Extract<Key, `tools.${string}`>;
  type: string;
  link: string;
}

export interface TechnologyGroup {
  category: Extract<Key, `about.${string}`>;
  items: Technology[];
}

export type ApproachStep = [string, string];

export interface EditorialImage {
  src: string;
  alt: string;
}

export interface ContactLinks {
  github: string;
  linkedin: string;
  email: string;
}

export const contact: ContactLinks = {
  github: 'https://github.com/rmkasendwa',
  linkedin: 'https://www.linkedin.com/in/rmkasendwa',
  email: 'mailto:kasendwaronald@gmail.com',
};

export const heroPortrait: EditorialImage = {
  src: '/images/ronald-editorial-portrait-placeholder.webp',
  alt: 'Ronald Kasendwa in a quiet editorial portrait near his workspace.',
};

export const approachPhoto: EditorialImage = {
  src: '/images/working-photo-placeholder.webp',
  alt: 'Ronald Kasendwa working through product and engineering notes at a desk.',
};

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Simplicity beats complexity.',
    copy: 'The best system is the clearest one that solves the problem well. Complexity has to earn its place.',
  },

  {
    number: '02',
    title: 'Shipping creates clarity.',
    copy: 'Real feedback is more valuable than imagined perfection. Deliver, learn, and improve with intent.',
  },

  {
    number: '03',
    title: 'User value comes first.',
    copy: 'Technology is a means, not the outcome. Good decisions begin with the person using the product.',
  },

  {
    number: '04',
    title: 'Maintainability matters.',
    copy: 'A product should remain understandable and adaptable long after its first release.',
  },

  {
    number: '05',
    title: 'Automation compounds.',
    copy: 'Reliable tools, tests, and delivery pipelines return time and confidence to the whole team.',
  },

  {
    number: '06',
    title: 'Products evolve.',
    copy: 'Strong products are shaped through measured iteration, not a single moment of inspiration.',
  },
];

export const capabilities: Capability[] = [
  {
    title: 'Product Development',
    copy: 'Turning early conversations into clear requirements, useful scope, and a product people can put to work.',
  },

  {
    title: 'Frontend Engineering',
    copy: 'Building fast, accessible interfaces with deliberate interaction design and resilient component systems.',
  },

  {
    title: 'Backend Engineering',
    copy: 'Designing dependable APIs, data models, integrations, and services around real product constraints.',
  },

  {
    title: 'Cloud Infrastructure',
    copy: 'Creating practical, observable environments that make deployment routine and operations predictable.',
  },

  {
    title: 'Developer Experience',
    copy: 'Improving the path from idea to production through tooling, automation, documentation, and sensible defaults.',
  },

  {
    title: 'Architecture & Systems Design',
    copy: "Making technical decisions that balance today's needs with the product's ability to grow and change.",
  },
];

export const selectedWork: Project[] = [
  {
    name: 'Sonavra',
    category: 'projects.categoryAudio',
    description: 'work.sonavraDescription',
    contribution: 'work.sonavraContribution',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Whisper', 'Docker'],
    href: '/work/sonavra',
  },

  {
    name: 'Rumble Unified Payment Flow',
    href: '/work/unified-payments',
    category: 'projects.categoryPayments',
    description: 'work.rumbleDescription',
    contribution: 'work.rumbleContribution',
    technologies: [
      'React',
      'TypeScript',
      { label: 'technology.payments' },
      { label: 'technology.components' },
    ],
  },

  {
    name: 'Skattebasserne',
    category: 'projects.categoryAi',
    image: '/images/projects/skattebasserne-placeholder.webp',
    imageAlt: 'Browser-style preview of the Skattebasserne AI tax guidance workflow.',
    featured: true,
    description: 'work.taxDescription',
    contribution: 'work.taxContribution',
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', { label: 'technology.ai' }, 'Next.js'],
  },

  {
    name: 'Locals',
    category: 'projects.categoryCreator',
    image: '/images/projects/locals-placeholder.webp',
    imageAlt: 'Browser-style preview of a creator publishing and community platform.',
    featured: true,
    description: 'work.localsDescription',
    contribution: 'work.localsContribution',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      { label: 'technology.subscriptions' },
      { label: 'technology.live' },
    ],
  },

  {
    name: 'awamo360',
    category: 'projects.categoryBanking',
    image: '/images/projects/awamo360-placeholder.webp',
    imageAlt: 'Compact product screenshot preview for a core banking operations platform.',
    description: 'work.awamoDescription',
    contribution: 'work.awamoContribution',
    technologies: ['React', 'NestJS', 'AWS', { label: 'technology.banking' }],
  },

  {
    name: 'Formula.Monks Topology',
    category: 'projects.categoryAutomation',
    description: 'work.topologyDescription',
    contribution: 'work.topologyContribution',
    technologies: ['React', 'TsED', 'Airtable', 'MongoDB', 'TypeScript'],
  },

  {
    name: 'Traccar SaaS',
    category: 'projects.categoryFleet',
    description: 'work.traccarDescription',
    contribution: 'work.traccarContribution',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', { label: 'technology.tracking' }, 'SaaS'],
  },

  {
    name: 'Sliding Tiles',
    category: 'projects.categoryConsumer',
    description: 'work.tilesDescription',
    contribution: 'work.tilesContribution',
    technologies: [
      'React',
      'WebSockets',
      { label: 'technology.live' },
      { label: 'technology.hosting' },
    ],
  },

  {
    name: 'Airtable Client',
    category: 'projects.categoryDeveloper',
    description: 'work.airtableDescription',
    contribution: 'work.airtableContribution',
    technologies: [
      'TypeScript',
      'SDK',
      { label: 'technology.tooling' },
      { label: 'technology.api' },
    ],
  },

  {
    name: 'Dubai Chamber Match',
    category: 'projects.categoryEnterprise',
    description: 'work.dubaiDescription',
    contribution: 'work.dubaiContribution',
    technologies: [
      'React',
      'Node.js',
      { label: 'technology.enterprise' },
      { label: 'technology.workflow' },
    ],
  },

  {
    name: 'PIMIS',
    category: 'projects.categoryGovernment',
    description: 'work.pimisDescription',
    contribution: 'work.pimisContribution',
    technologies: [
      'TypeScript',
      'Node.js',
      { label: 'technology.government' },
      { label: 'technology.systems' },
    ],
  },

  {
    name: 'PayWay Express',
    category: 'projects.categoryPayment',
    description: 'work.paywayDescription',
    contribution: 'work.paywayContribution',
    technologies: [
      'TypeScript',
      'Node.js',
      { label: 'technology.payments' },
      { label: 'technology.integrations' },
      { label: 'technology.automation' },
    ],
  },
];

export const openSourceTools: OpenSourceTool[] = [
  {
    name: 'airtable-client',
    description: 'tools.airtableDescription',
    type: 'SDK',
    link: '',
  },

  {
    name: 'mui-extensions / @infinite-debugger/react-mui',
    description: 'tools.muiDescription',
    type: 'Component library',
    link: '',
  },

  {
    name: '@infinite-debugger/swagger-to-ts',
    description: 'tools.swaggerDescription',
    type: 'Utility',
    link: '',
  },

  {
    name: 'infinite-debugger/rmk-utils',
    description: 'tools.utilsDescription',
    type: 'Utility',
    link: '',
  },

  {
    name: 'SVG Map Extra',
    description: 'tools.mapDescription',
    type: 'Utility',
    link: '',
  },

  {
    name: 'cropit contribution',
    description: 'tools.cropDescription',
    type: 'Contribution',
    link: '',
  },
];

export const technologies: TechnologyGroup[] = [
  {
    category: 'about.frontend',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'SolidJS',
      'Angular',
      'Tailwind CSS',
      'Material UI',
    ],
  },

  {
    category: 'about.backend',
    items: [
      'Node.js',
      'NestJS',
      'Express',
      'TsED',
      { label: 'technology.rest' },
      'GraphQL',
      'C# / .NET',
      'Java',
    ],
  },

  {
    category: 'about.data',
    items: ['PostgreSQL', 'MongoDB', 'ClickHouse', 'SQL', 'Prisma', 'TypeORM'],
  },

  {
    category: 'about.infrastructure',
    items: [
      'AWS',
      'Docker',
      'Pulumi',
      'Terraform',
      'ECS',
      'Route53',
      'RDS',
      'ECR',
      'CloudWatch',
      'AWS CDK',
      'S3',
    ],
  },

  {
    category: 'about.tooling',
    items: ['Git', 'GitHub Actions', 'pnpm', 'npm', 'React Query', 'OpenAPI', 'Swagger'],
  },

  {
    category: 'about.quality',
    items: [
      'Jest',
      'Playwright',
      { label: 'technology.unit' },
      { label: 'technology.integration' },
      { label: 'technology.endToEnd' },
      { label: 'technology.review' },
    ],
  },
];

export const approach: ApproachStep[] = [
  ['Understand', 'Find the real user problem before prescribing a technical answer.'],
  ['Define', 'Align product goals, business constraints, and engineering reality.'],
  ['Build', 'Deliver the smallest complete version that creates meaningful value.'],
  ['Operate', 'Make quality, deployment, and observability part of the product.'],
  ['Evolve', 'Use evidence from production to decide what the product needs next.'],
];
