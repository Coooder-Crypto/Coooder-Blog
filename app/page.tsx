import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer';
import { publishedPosts } from '@/lib/publishedPosts';
import { buildHomeJsonLd } from '@/lib/structuredData';

import Main from './Main';

export default async function Page() {
  const sortedPosts = sortPosts([...publishedPosts]);
  const posts = allCoreContent(sortedPosts);
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Main posts={posts} />
    </>
  );
}
