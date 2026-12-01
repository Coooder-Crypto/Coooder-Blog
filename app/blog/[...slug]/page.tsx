import 'css/prism.css';
import 'katex/dist/katex.css';

import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { MDXLayoutRenderer } from 'pliny/mdx-components';
import type { Blog } from 'contentlayer/generated';
import { notFound } from 'next/navigation';
import { publishedPosts } from '@/lib/publishedPosts';
import { coreContent, sortPosts } from 'pliny/utils/contentlayer';

import { components } from '@/components/ui';
import { PostSimple, PostLayout, PostBanner } from '@/components/layouts';
import siteMetadata from '@/data/siteMetadata';

const defaultLayout = 'PostLayout';
export const dynamicParams = false;
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
};

export const generateStaticParams = async () => {
  return publishedPosts.map((p) => ({ slug: p.slug.split('/').map((name) => decodeURI(name)) }));
};

export async function generateMetadata(props: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const resolvedParams = await props.params;
  const slug = decodeURI(resolvedParams.slug.join('/'));
  const post = publishedPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Not Found',
      robots: { index: false, follow: false },
    };
  }

  const canonicalFromFrontmatter = post.canonicalUrl?.trim();
  const canonical = canonicalFromFrontmatter
    ? canonicalFromFrontmatter.startsWith('http')
      ? canonicalFromFrontmatter
      : `${siteMetadata.siteUrl}${canonicalFromFrontmatter.startsWith('/') ? '' : '/'}${canonicalFromFrontmatter}`
    : `${siteMetadata.siteUrl}/blog/${post.slug}`;
  const description = post.summary || siteMetadata.description;
  const generatedOgPath = `/static/images/og/${post.slug}.jpg`;
  const defaultPostOg = existsSync(path.join(process.cwd(), 'public', generatedOgPath))
    ? generatedOgPath
    : siteMetadata.socialBanner;
  const images = Array.isArray(post.images)
    ? post.images.length > 0
      ? post.images
      : [defaultPostOg]
    : post.images
      ? [post.images]
      : [defaultPostOg];

  return {
    title: post.title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: post.title,
      description,
      url: canonical,
      siteName: siteMetadata.title,
      images,
      locale: post.bodyLanguage === 'en' ? 'en_US' : 'zh_CN',
      type: 'article',
    },
    twitter: {
      title: post.title,
      description,
      card: 'summary_large_image',
      images,
    },
  };
}

import { clawCodeSeries } from '@/data/readingPaths';
import { buildArticleBreadcrumbJsonLd } from '@/lib/structuredData';

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolvedParams = await params;
  const slug = decodeURI(resolvedParams.slug.join('/'));
  const post = publishedPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const mainContent = coreContent(post);
  const jsonLd = post.structuredData;
  const seriesPosts = clawCodeSeries.chapters
    .map((chapter) => publishedPosts.find((item) => item.slug === chapter.slug))
    .filter((item): item is Blog => !!item);
  // BlogNav expects older/previous at index + 1, so reverse chapter order here.
  const sortedPosts = seriesPosts.some((item) => item.slug === slug)
    ? [...seriesPosts].reverse()
    : sortPosts([...publishedPosts]);
  const postIndex = sortedPosts.findIndex((item) => item.slug === slug);
  const prevPost = postIndex >= 0 ? sortedPosts[postIndex + 1] : undefined;
  const nextPost = postIndex > 0 ? sortedPosts[postIndex - 1] : undefined;
  const prev = prevPost ? { path: prevPost.path, title: prevPost.title, titleEn: prevPost.titleEn } : undefined;
  const next = nextPost ? { path: nextPost.path, title: nextPost.title, titleEn: nextPost.titleEn } : undefined;

  const currentTags = new Set((post.tags ?? []).map((t) => t.toLowerCase()));
  const related = sortPosts([...publishedPosts])
    .filter((candidate) => candidate.slug !== slug && candidate.slug !== prevPost?.slug && candidate.slug !== nextPost?.slug)
    .map((candidate) => ({
      candidate,
      overlap: (candidate.tags ?? []).filter((t) => currentTags.has(t.toLowerCase())).length,
    }))
    .filter((item) => item.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 2)
    .map(({ candidate }) => ({
      slug: candidate.slug,
      title: candidate.title,
      titleEn: candidate.titleEn,
      summary: candidate.summary,
      summaryEn: candidate.summaryEn,
      tag: candidate.tags?.[0],
    }));

  const Layout = layouts[post.layout || defaultLayout];
  const breadcrumbJsonLd = buildArticleBreadcrumbJsonLd({ slug: post.slug, title: post.title });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Layout content={mainContent} prev={prev} next={next} related={related}>
        <MDXLayoutRenderer code={post.body.code} components={components} toc={post.toc} />
      </Layout>
    </>
  );
}
