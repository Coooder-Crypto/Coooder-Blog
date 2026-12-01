import { sortPosts } from 'pliny/utils/contentlayer';
import siteMetadata from '@/data/siteMetadata';
import { publishedPosts } from '@/lib/publishedPosts';
import { projectEvidence } from '@/data/projectEvidence';

export const dynamic = 'force-static';

export function GET() {
  const siteUrl = siteMetadata.siteUrl.replace(/\/$/, '');
  const posts = sortPosts([...publishedPosts]);

  const lines = [
    `# ${siteMetadata.title}`,
    '',
    `> ${siteMetadata.description}`,
    '',
    '## Canonical Identity',
    '',
    '- Name: Coooder (Fullstack & AI Agent Engineer, Beijing, China; BUPT M.Eng.)',
    '- Core Focus: Agent Harnesses (Context / Execution / Verification), AI-Native Engineering, Context Compaction, Local-First Personal Systems (Jarvis, MemTable, Vital Agent Sync)',
    '- Key Empirical Finding: Across 192.4 attributable minutes of multi-stack AI coding (npm package, Next.js web app, Swift/iOS app), 60.7% went to verification and feedback loops vs. 24.0% to direct code editing.',
    `- Canonical Site: ${siteUrl}`,
    `- Full Context for LLMs: ${siteUrl}/llms-full.txt`,
    `- RSS Feed: ${siteUrl}/feed.xml`,
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    `- About / Personal Dossier: ${siteUrl}/about`,
    `- Now / Current Focus: ${siteUrl}/now`,
    `- Projects: ${siteUrl}/projects`,
    `- Agent Harness Research Radar: ${siteUrl}/library`,
    `- GitHub: ${siteMetadata.github}`,
    `- X: ${siteMetadata.twitter}`,
    `- Email: ${siteMetadata.email}`,
    '',
    '## Featured Projects',
    '',
    ...projectEvidence.map(
      (project) =>
        `- [${project.title}](https://github.com/${project.repo}) (${project.status.en}): ${project.implementation.en}`
    ),
    `- [Jarvis](${siteUrl}/projects#jarvis-system) (Private local-first personal agent stack): Decouples the upstream Hermes runtime from prompts, controlled PostgreSQL personal ledgers, HealthKit MCP sync, and a Git-backed Obsidian second brain (jarvis-brain).`,
    '',
    '## Published Essays & Engineering Notes',
    '',
    ...posts.map((post) => {
      const date = post.date.slice(0, 10);
      const summary = post.summaryEn || post.summary || '';
      const titleLine = post.titleEn ? `${post.title} / ${post.titleEn}` : post.title;
      return `- [${titleLine}](${siteUrl}/blog/${post.slug}) (${date}): ${summary}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
