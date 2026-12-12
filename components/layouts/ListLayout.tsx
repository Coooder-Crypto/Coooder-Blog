'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { formatDate } from 'pliny/utils/formatDate';
import { CoreContent } from 'pliny/utils/contentlayer';
import type { Blog } from 'contentlayer/generated';

import { Link, Tag } from '@/components/ui';
import { useLanguage } from '@/lib/i18n';
import { getLocalizedBlogContent } from '@/lib/blogUtils';
import ReadingPaths from '@/components/blog/ReadingPaths';
import { blogCovers } from '@/data/blogCovers';

const queryEvent = 'blog-query-change';
const subscribeToQuery = (notify: () => void) => {
  window.addEventListener('popstate', notify);
  window.addEventListener(queryEvent, notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener(queryEvent, notify);
  };
};
const getQuery = () => window.location.search;
const getServerQuery = () => '';

const agentTags = new Set([
  'agents',
  'agent-harness',
  'ai-native-engineering',
  'context-management',
  'ai',
  'jarvis',
  'memory',
  'source-code',
  'automation',
]);

type CategoryKey = 'all' | 'agent' | 'frontend';

function isAgentPost(post: CoreContent<Blog>) {
  return Boolean(post.tags?.some((tag) => agentTags.has(tag.toLowerCase())));
}

function updateQuery(query: string, page: number, tab: CategoryKey = 'all', push = false) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (tab !== 'all') url.searchParams.set('tab', tab);
  else url.searchParams.delete('tab');
  if (page > 1) url.searchParams.set('page', String(page));
  else url.searchParams.delete('page');
  const target = `${url.pathname}${url.search}${url.hash}`;
  if (push) window.history.pushState(null, '', target);
  else window.history.replaceState(null, '', target);
  window.dispatchEvent(new Event(queryEvent));
}

interface PaginationMeta {
  totalPages: number;
  currentPage: number;
}

interface PaginationProps extends PaginationMeta {
  onPageChange: (page: number) => void;
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[];
  title: string;
  initialDisplayPosts?: CoreContent<Blog>[];
  pagination?: PaginationMeta;
  postsPerPage?: number;
  showReadingPaths?: boolean;
}

function Pagination({ totalPages, currentPage, onPageChange }: PaginationProps) {
  const { t } = useLanguage();
  const prevPage = currentPage - 1 > 0;
  const nextPage = currentPage + 1 <= totalPages;

  return (
    <div className="space-y-2 pb-8 pt-6 md:space-y-5">
      <nav className="flex justify-between">
        {!prevPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!prevPage}>
            {t('blog.previous')}
          </button>
        )}
        {prevPage && (
          <button onClick={() => onPageChange(currentPage - 1)} className="text-primary-500 hover:underline">
            {t('blog.previous')}
          </button>
        )}
        <span>
          {currentPage} {t('blog.pageOf')} {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!nextPage}>
            {t('blog.next')}
          </button>
        )}
        {nextPage && (
          <button onClick={() => onPageChange(currentPage + 1)} className="text-primary-500 hover:underline">
            {t('blog.next')}
          </button>
        )}
      </nav>
    </div>
  );
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  postsPerPage,
  showReadingPaths = false,
}: ListLayoutProps) {
  const { t, language } = useLanguage();
  const queryString = useSyncExternalStore(subscribeToQuery, getQuery, getServerQuery);
  const query = new URLSearchParams(queryString);
  const searchValue = query.get('q') ?? '';
  const rawTab = query.get('tab');
  const activeTab: CategoryKey = showReadingPaths && (rawTab === 'agent' || rawTab === 'frontend') ? rawTab : 'all';
  const pageParam = query.get('page');
  const requestedPage = pageParam && /^[1-9]\d*$/.test(pageParam) ? Number(pageParam) : 1;
  const derivedPostsPerPage =
    postsPerPage ??
    (initialDisplayPosts.length || (pagination ? Math.ceil(posts.length / pagination.totalPages) : posts.length));
  const agentCount = posts.filter(isAgentPost).length;
  const frontendCount = posts.length - agentCount;
  const categoryPosts =
    activeTab === 'agent'
      ? posts.filter(isAgentPost)
      : activeTab === 'frontend'
        ? posts.filter((post) => !isAgentPost(post))
        : posts;
  const filteredBlogPosts = categoryPosts.filter((post) => {
    const localizedPost = getLocalizedBlogContent(post, language);
    const searchContent = [
      localizedPost.title,
      localizedPost.summary,
      post.title,
      post.titleEn,
      post.summary,
      post.summaryEn,
      post.tags?.join(' '),
    ]
      .filter(Boolean)
      .join(' ');
    return searchContent.toLowerCase().includes(searchValue.trim().toLowerCase());
  });
  const totalPages = pagination
    ? Math.max(1, Math.ceil(filteredBlogPosts.length / Math.max(1, derivedPostsPerPage)))
    : 1;
  const currentPage = Math.min(requestedPage, totalPages);
  const start = derivedPostsPerPage * (currentPage - 1);
  const displayPosts = pagination ? filteredBlogPosts.slice(start, start + derivedPostsPerPage) : filteredBlogPosts;

  useEffect(() => {
    if (pageParam !== null && pageParam !== (currentPage > 1 ? String(currentPage) : null)) {
      updateQuery(searchValue, currentPage, activeTab);
    }
  }, [pageParam, currentPage, searchValue, activeTab]);

  const handlePageChange = (page: number) => {
    if (!pagination) return;
    if (page < 1 || page > totalPages) return;
    updateQuery(searchValue, page, activeTab, true);
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  };

  return (
    <>
      <div className="blog-index">
        <header className="editorial-page-heading">
          <h1>{title}</h1>
          <p>
            {language === 'zh'
              ? '记录 AI-Native Engineering、Agent Runtime 拆解、Jarvis 实践与全栈工程基础。'
              : 'Notes on AI-native engineering, agent runtimes, personal systems, and fullstack fundamentals.'}
          </p>
        </header>
        <div className="pixel-divider" aria-hidden="true" />
        <div className="blog-toolbar">
          {showReadingPaths && (
            <div className="blog-category-tabs" role="tablist" aria-label={language === 'zh' ? '文章主题分组' : 'Post topics'}>
              {[
                { key: 'all' as const, label: language === 'zh' ? '全部文章' : 'All posts', count: posts.length },
                {
                  key: 'agent' as const,
                  label: language === 'zh' ? 'Agent 与 AI-Native' : 'Agents & AI-Native',
                  count: agentCount,
                },
                {
                  key: 'frontend' as const,
                  label: language === 'zh' ? '前端与全栈归档' : 'Frontend archive',
                  count: frontendCount,
                },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === item.key}
                  onClick={() => updateQuery(searchValue, 1, item.key, true)}
                  className={`blog-category-tab ${activeTab === item.key ? 'active' : ''}`}
                >
                  {item.label}
                  <span>{item.count}</span>
                </button>
              ))}
            </div>
          )}
          <div className="relative max-w-[380px]">
            <label>
              <span className="sr-only">{t('blog.searchArticles')}</span>
              <input
                aria-label={t('blog.searchArticles')}
                type="search"
                value={searchValue}
                onChange={(e) => updateQuery(e.target.value, 1, activeTab)}
                placeholder={t('blog.searchArticles')}
                className="blog-search"
              />
            </label>
          </div>
          {showReadingPaths && !searchValue.trim() && currentPage === 1 && activeTab === 'all' && (
            <details className="reading-paths-drawer">
              <summary>{language === 'zh' ? '推荐阅读路径（3 条主线）' : 'Curated reading paths (3 tracks)'}</summary>
              <ReadingPaths />
            </details>
          )}
        </div>
        {searchValue.trim() && (
          <p className="blog-search-status" role="status">
            {language === 'zh'
              ? `找到 ${filteredBlogPosts.length} 篇文章`
              : `${filteredBlogPosts.length} articles found`}
          </p>
        )}
        <ul className="blog-posts">
          {!filteredBlogPosts.length && <li role="status">{t('blog.noPostsFound')}</li>}
          {displayPosts.map((post) => {
            const localizedPost = getLocalizedBlogContent(post, language);
            const { path, date, tags, slug } = post;
            const { title, summary } = localizedPost;
            const cover = blogCovers[slug];
            return (
              <li key={path} className="py-4">
                <article className="space-y-2 xl:grid xl:grid-cols-4 xl:items-start xl:gap-6 xl:space-y-0">
                  <div className="space-y-3">
                    <dl>
                      <dt className="sr-only">{t('common.publishedOn')}</dt>
                      <dd className="text-base font-medium leading-6 text-gray-500 dark:text-gray-400">
                        <time dateTime={date}>{formatDate(date, language === 'zh' ? 'zh-CN' : 'en-US')}</time>
                      </dd>
                    </dl>
                    {cover && (
                      <Link href={`/${path}`} className="blog-list-plate" aria-label={title}>
                        <img
                          src={cover.src}
                          alt={cover.alt[language]}
                          loading="lazy"
                          decoding="async"
                        />
                      </Link>
                    )}
                  </div>
                  <div className="space-y-3 xl:col-span-3">
                    <div>
                      <h3 className="text-2xl font-bold leading-8 tracking-tight">
                        <Link href={`/${path}`} className="text-gray-900 dark:text-gray-100">
                          {title}
                        </Link>
                      </h3>
                      <div className="flex flex-wrap">
                        {tags?.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </div>
                    <div className="prose max-w-none text-gray-500 dark:text-gray-400">{summary}</div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
      {pagination && totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      )}
    </>
  );
}
