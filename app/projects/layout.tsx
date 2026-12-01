import type { ReactNode } from 'react';

import { genPageMetadata } from 'app/seo';
import { buildProjectsJsonLd } from '@/lib/structuredData';

export const metadata = genPageMetadata({
  title: '项目',
  description:
    'Coooder 的代表项目：Vital Agent Sync（本地 HealthKit MCP）、MemTable（Agent 结构化账本运行时）、AI Capital Map 与 Jarvis 本地优先个人 Agent 系统。',
});

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  const jsonLd = buildProjectsJsonLd();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
