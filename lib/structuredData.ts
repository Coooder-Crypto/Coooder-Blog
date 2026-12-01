import siteMetadata from '@/data/siteMetadata';
import { projectEvidence } from '@/data/projectEvidence';

const SITE_URL = siteMetadata.siteUrl.replace(/\/$/, '');
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildPersonEntity() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Coooder',
    alternateName: 'Coooder-Crypto',
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}${siteMetadata.image}`,
    email: `mailto:${siteMetadata.email}`,
    jobTitle: 'Fullstack & AI Agent Engineer',
    description:
      'Fullstack engineer focused on Agent Harnesses (Context, Execution, Verification), AI-Native Engineering, and local-first personal agent systems (Jarvis, MemTable, Vital Agent Sync).',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Beijing University of Posts and Telecommunications (BUPT)',
    },
    sameAs: [siteMetadata.github, siteMetadata.twitter, `${SITE_URL}/about`],
    knowsAbout: [
      'Agent Harness',
      'AI-Native Engineering',
      'Context Compaction',
      'Model Context Protocol (MCP)',
      'Local-First Personal Agent Systems',
      'Structured Agent Memory (MemTable)',
      'Fullstack TypeScript & Next.js',
      'Python Systems Engineering',
    ],
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: siteMetadata.title,
        alternateName: 'Coooder',
        url: SITE_URL,
        description: siteMetadata.description,
        inLanguage: ['zh-CN', 'en'],
        publisher: { '@id': PERSON_ID },
        author: { '@id': PERSON_ID },
      },
      buildPersonEntity(),
    ],
  };
}

export function buildAboutJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: 'About Coooder — Agent Harness & Fullstack Engineering',
        mainEntity: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      buildPersonEntity(),
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/about#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Coooder?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Coooder is a fullstack and AI agent engineer based in Beijing (BUPT M.Eng.) working on Agent Harnesses, AI-Native Engineering, developer tooling, and local-first personal agent systems including Jarvis, MemTable, and Vital Agent Sync.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is Agent Harness and AI-Native Engineering?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'In Coooder’s writing and empirical measurements (192.4 minutes across npm, Next.js, and iOS projects where 60.7% of execution time went to verification loops vs. 24.0% to editing code), an Agent Harness is the Context, Execution, and Verification infrastructure that turns probabilistic coding models into repeatable, verifiable engineering loops.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is MemTable?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'MemTable (github.com/Coooder-Crypto/mem-table) is an open-source, local-first structured SQLite ledger runtime for long-running AI agents. It separates soft narrative memory from a structured auditable ledger: memory recalls what happened, while the ledger computes what actually changed.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is Jarvis?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Jarvis is Coooder’s self-hosted, local-first personal agent stack running on a private Tailscale node. It decouples the upstream Hermes runtime from prompts, controlled PostgreSQL personal ledgers, HealthKit MCP sync (Vital Agent Sync), and a Git-backed Obsidian second brain (jarvis-brain).',
            },
          },
        ],
      },
    ],
  };
}

export function buildProjectsJsonLd() {
  const openSourceSoftware = projectEvidence.map((project) => ({
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.implementation.en,
    codeRepository: `https://github.com/${project.repo}`,
    url: `https://github.com/${project.repo}`,
    author: { '@id': PERSON_ID },
  }));

  const jarvisSoftware = {
    '@type': 'SoftwareApplication',
    name: 'Jarvis',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS',
    description:
      'Self-hosted, local-first personal agent stack decoupling the upstream Hermes runtime from prompts, controlled PostgreSQL personal data, and a Git-backed Obsidian second brain.',
    url: `${SITE_URL}/projects#jarvis-system`,
    author: { '@id': PERSON_ID },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/projects#collection`,
        url: `${SITE_URL}/projects`,
        name: 'Projects by Coooder',
        description:
          'Selected Agent Harness, local-first MCP, structured agent memory, and AI research systems built by Coooder.',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
      },
      buildPersonEntity(),
      ...openSourceSoftware,
      jarvisSoftware,
    ],
  };
}

export function buildArticleBreadcrumbJsonLd(post: { slug: string; title: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_URL}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };
}
