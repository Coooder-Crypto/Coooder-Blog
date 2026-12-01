import { genPageMetadata } from 'app/seo';
import { Authors, allAuthors } from 'contentlayer/generated';
import { coreContent } from 'pliny/utils/contentlayer';
import { MDXLayoutRenderer } from 'pliny/mdx-components';

import AuthorLayout from '@/components/layouts/AuthorLayout';
import { buildAboutJsonLd } from '@/lib/structuredData';

export const metadata = genPageMetadata({
  title: '关于我',
  description:
    '认识 Coooder：专注于 Agent Harness、AI-Native Engineering 与本地优先个人系统（Jarvis、MemTable、Vital Agent Sync）的全栈工程师。',
});

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors;
  const mainContent = coreContent(author);
  const jsonLd = buildAboutJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AuthorLayout content={mainContent}>
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  );
}
