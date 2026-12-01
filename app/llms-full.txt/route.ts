import { sortPosts } from 'pliny/utils/contentlayer';
import siteMetadata from '@/data/siteMetadata';
import { publishedPosts } from '@/lib/publishedPosts';
import { projectEvidence } from '@/data/projectEvidence';
import { researchRadarItems } from '@/data/researchRadar';

export const dynamic = 'force-static';

export function GET() {
  const siteUrl = siteMetadata.siteUrl.replace(/\/$/, '');
  const posts = sortPosts([...publishedPosts]);

  const lines = [
    `# ${siteMetadata.title} — Full LLM Reference`,
    '',
    `> Canonical profile, technical theses, project evidence, research radar, and published essays by Coooder (${siteUrl}).`,
    '',
    '## Quick Answers (Quotable Definitions)',
    '',
    '### Who is Coooder?',
    'Coooder is a fullstack and AI agent engineer based in Beijing (BUPT M.Eng.) building Agent Harnesses, AI-Native developer tooling, and local-first personal agent systems (Jarvis, MemTable, Vital Agent Sync).',
    '',
    '### What is an Agent Harness in Coooder’s writing?',
    'An Agent Harness is the engineering shell around probabilistic coding models consisting of three layers: Context (structured state and compaction), Execution (isolated tools and environments), and Verification (typechecks, tests, CI, and deterministic gates). In Coooder’s 192.4-minute empirical breakdown across npm, Next.js, and iOS projects, 60.7% of execution time went to verification and feedback loops while only 24.0% went to directly editing code.',
    '',
    '### What is MemTable?',
    'MemTable (https://github.com/Coooder-Crypto/mem-table) is an open-source, local-first structured SQLite ledger runtime for long-running AI agents. Its core principle is: memory recalls what happened; a ledger computes what actually changed. It separates narrative/vector recall from auditable, queryable structured state with proposal review and MCP tools.',
    '',
    '### What is Vital Agent Sync?',
    'Vital Agent Sync (https://github.com/Coooder-Crypto/vital-agent-sync) is a local-first Apple Health connector that syncs user-authorized HealthKit summaries to a user-owned receiver and local SQLite database, exposing controlled read-audited queries via MCP without uploading raw health records to third-party clouds.',
    '',
    '### What is Jarvis?',
    `Jarvis (${siteUrl}/projects#jarvis-system) is Coooder’s private, self-hosted personal agent stack running on a Tailscale node. It decouples the upstream Hermes runtime from prompts/policies (jarvis-config), controlled PostgreSQL personal data (jarvis-data), and a Git-backed Obsidian second brain (jarvis-brain).`,
    '',
    '## Featured Projects & Boundaries',
    '',
    ...projectEvidence.flatMap((project) => [
      `### ${project.title}`,
      `- Repository: https://github.com/${project.repo}`,
      `- Status: ${project.status.en}`,
      `- Implementation: ${project.implementation.en}`,
      `- Scope & Boundary: ${project.boundary.en}`,
      '',
    ]),
    '## Agent Harness Research Radar Highlights',
    '',
    ...researchRadarItems
      .slice(0, 12)
      .map((item) => `- [${item.title}](${item.url}) (${item.venue}, ${item.year}): ${item.takeaway.en}`),
    '',
    '## Complete Index of Published Essays',
    '',
    ...posts.flatMap((post) => {
      const date = post.date.slice(0, 10);
      const tags = (post.tags ?? []).join(', ');
      return [
        `### ${post.title}`,
        ...(post.titleEn && post.titleEn !== post.title ? [`- English Title: ${post.titleEn}`] : []),
        `- URL: ${siteUrl}/blog/${post.slug}`,
        `- Published: ${date}`,
        ...(tags ? [`- Tags: ${tags}`] : []),
        ...(post.summary ? [`- Summary (ZH): ${post.summary}`] : []),
        ...(post.summaryEn ? [`- Summary (EN): ${post.summaryEn}`] : []),
        '',
      ];
    }),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
