import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fromHtmlIsomorphic } from 'hast-util-from-html-isomorphic';
import { transformSync } from 'esbuild';

// Inspect the actual static output consumed by crawlers, not client-only state.
function readPage(route) {
  const path = route ? `out/${route}.html` : 'out/index.html';
  assert.ok(existsSync(path), `Build first: missing ${path}`);
  const nodes = [];
  const visit = (node) => {
    nodes.push(node);
    node.children?.forEach(visit);
  };
  visit(fromHtmlIsomorphic(readFileSync(path, 'utf8')));
  const meta = (key) =>
    nodes.find((node) => node.tagName === 'meta' && (node.properties.name === key || node.properties.property === key))
      ?.properties.content;
  const canonical = nodes.find((node) => node.tagName === 'link' && node.properties.rel?.includes('canonical'))
    ?.properties.href;
  assert.equal(meta('description'), meta('og:description'), `${route}: OG description`);
  assert.equal(meta('description'), meta('twitter:description'), `${route}: Twitter description`);
  assert.equal(meta('og:title'), meta('twitter:title'), `${route}: share title`);
  assert.equal(meta('og:image'), meta('twitter:image'), `${route}: share image`);
  assert.ok(
    canonical && new URL(canonical).origin === 'https://coooder.space',
    `${route}: absolute canonical`
  );
  assert.ok(
    !nodes.some((node) => node.tagName === 'link' && node.properties.hrefLang),
    `${route}: no untranslated language alternate`
  );
  return { nodes, meta, canonical };
}

for (const route of ['', 'blog', 'projects', 'about', 'now', 'tags', 'resume']) {
  const { meta } = readPage(route);
  assert.equal(meta('og:locale'), 'zh_CN', `${route}: default locale`);
}

const posts = JSON.parse(readFileSync('.contentlayer/generated/Blog/_index.json', 'utf8'));
const drafts = posts.filter((post) => post.draft === true);
assert.ok(
  drafts.some((post) => post.slug === '__draft-publication-check'),
  'Draft regression fixture must be loaded'
);
for (const draft of drafts) {
  assert.ok(!existsSync(path.join('out/static/images/blog', draft.slug)), 'Draft assets exported: ' + draft.slug);
  assert.ok(!existsSync(`out/blog/${draft.slug}.html`), `Draft page exported: ${draft.slug}`);
  assert.ok(!existsSync(`out/blog/${draft.slug}/index.html`), `Draft directory exported: ${draft.slug}`);
}
// Resolve relative links from the served route, just as a browser would.
function checkLocalLinks(filename, html) {
  const origin = 'https://coooder.space';
  const relative = path.relative('out', filename).split(path.sep).join('/');
  const route = ('/' + relative).replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  const root = path.resolve('out');
  const visit = (node) => {
    for (const key of ['href', 'src']) {
      const value = node.properties?.[key];
      if (typeof value !== 'string' || !value || value.startsWith('#')) continue;
      const url = new URL(value, origin + route);
      if (url.origin !== origin) continue;
      const base = path.resolve(root, '.' + decodeURIComponent(url.pathname));
      const found = [base, base + '.html', path.join(base, 'index.html')].some(
        (file) => file.startsWith(root + path.sep) && existsSync(file) && statSync(file).isFile()
      );
      assert.ok(found, filename + ': broken local link ' + value);
    }
    node.children?.forEach(visit);
  };
  visit(fromHtmlIsomorphic(html));
}

function checkExport(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      checkExport(filename);
      continue;
    }
    if (!/\.(html|txt|json|js|xml)$/.test(entry.name)) continue;
    const text = readFileSync(filename, 'utf8');
    if (filename.endsWith('.html')) checkLocalLinks(filename, text);
    for (const draft of drafts) {
      assert.ok(!text.includes(`/blog/${draft.slug}`), `Draft URL leaked into ${filename}`);
    }
    assert.ok(!/DRAFT_REGRESSION_|draft-regression-7d9a/.test(text), `Draft content leaked into ${filename}`);
  }
}
checkExport('out');
const publicSlugs = JSON.parse(readFileSync('app/published-slugs.json', 'utf8'));
assert.deepEqual(
  [...publicSlugs].sort(),
  posts
    .filter((post) => !post.draft)
    .map((post) => post.slug)
    .sort()
);
for (const post of posts.filter((item) => !item.draft)) {
  const { nodes, meta } = readPage(`blog/${post.slug}`);
  const language = post.bodyLanguage === 'en' ? 'en' : 'zh-CN';
  assert.equal(meta('og:locale'), language === 'en' ? 'en_US' : 'zh_CN');
  assert.equal(meta('og:title'), post.title);
  assert.ok(
    nodes.some((node) => node.tagName === 'div' && node.properties.lang === language),
    `${post.slug}: article body language`
  );
  const structuredBlocks = nodes
    .filter((node) => node.tagName === 'script' && node.properties.type === 'application/ld+json')
    .map((node) => JSON.parse(node.children.map((child) => child.value || '').join('')));
  const blogPosting = structuredBlocks.find((item) => item['@type'] === 'BlogPosting');
  assert.ok(blogPosting, `${post.slug}: BlogPosting structured data`);
  assert.equal(blogPosting.inLanguage, language);
  assert.ok(blogPosting.author?.name, `${post.slug}: BlogPosting author`);
  assert.ok(
    structuredBlocks.some((item) => item['@type'] === 'BreadcrumbList'),
    `${post.slug}: BreadcrumbList structured data`
  );
  const ogImage = meta('og:image');
  assert.ok(ogImage, `${post.slug}: og:image present`);
  const ogPathname = new URL(ogImage).pathname;
  assert.ok(existsSync(`public${ogPathname}`), `${post.slug}: og:image asset exists (${ogPathname})`);
}

function readJsonLdTypes(route) {
  const { nodes } = readPage(route);
  const types = new Set();
  for (const node of nodes) {
    if (node.tagName === 'script' && node.properties.type === 'application/ld+json') {
      const parsed = JSON.parse(node.children.map((child) => child.value || '').join(''));
      if (parsed['@type']) types.add(parsed['@type']);
      if (Array.isArray(parsed['@graph'])) {
        for (const item of parsed['@graph']) {
          if (item['@type']) types.add(item['@type']);
        }
      }
    }
  }
  return types;
}

const homeTypes = readJsonLdTypes('');
assert.ok(homeTypes.has('WebSite') && homeTypes.has('Person'), 'Home must include WebSite and Person JSON-LD');
const aboutTypes = readJsonLdTypes('about');
assert.ok(aboutTypes.has('ProfilePage') && aboutTypes.has('FAQPage'), 'About must include ProfilePage and FAQPage JSON-LD');
const projectTypes = readJsonLdTypes('projects');
assert.ok(projectTypes.has('SoftwareSourceCode'), 'Projects must include SoftwareSourceCode JSON-LD');

assert.ok(existsSync('out/feed.xml'), 'RSS feed must be exported');
assert.ok(readFileSync('out/feed.xml', 'utf8').includes('<rss version="2.0"'), 'RSS feed must be valid RSS 2.0');
assert.ok(existsSync('out/llms.txt'), 'llms.txt must be exported');
assert.ok(existsSync('out/llms-full.txt'), 'llms-full.txt must be exported');
assert.ok(readFileSync('out/llms-full.txt', 'utf8').includes('MemTable'), 'llms-full.txt must include MemTable');
assert.ok(readFileSync('out/robots.txt', 'utf8').includes('OAI-SearchBot'), 'robots.txt must allow OAI-SearchBot');
assert.ok(readFileSync('out/sitemap.xml', 'utf8').includes('/library'), 'sitemap.xml must include /library');
assert.ok(readFileSync('out/sitemap.xml', 'utf8').includes('/now'), 'sitemap.xml must include /now');
assert.ok(!existsSync('out/search.json'), 'Stale template search.json must remain removed');

const source = readFileSync('data/projectEvidence.ts', 'utf8');
const { code } = transformSync(source, { loader: 'ts', format: 'esm' });
const { projectEvidence } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
const { nodes } = readPage('projects');
assert.equal(nodes.filter((node) => node.tagName === 'article').length, 3, 'One case per featured project');
const screenshots = nodes.filter(
  (node) => node.tagName === 'details' && node.properties.className?.includes('evidence-screenshot')
);
assert.equal(screenshots.length, 1, 'One optional demo screenshot');
assert.ok(
  screenshots.every((node) => !node.properties.open),
  'Screenshots start collapsed'
);
for (const project of projectEvidence) {
  assert.match(project.revision, /^[a-f0-9]{40}$/);
  assert.ok(project.sources.length >= 2);
  for (const source of project.sources) {
    const href = `https://github.com/${project.repo}/blob/${project.revision}/${source.path}`;
    assert.ok(
      nodes.some((node) => node.tagName === 'a' && node.properties.href === href),
      `Missing evidence link: ${href}`
    );
    assert.ok(source.label.zh && source.label.en);
  }
  if (project.screenshot) assert.ok(existsSync(`public${project.screenshot.src}`));
}

for (const file of [
  '.github/workflows/notion-sync.yml',
  '.github/workflows/social-sync.yml',
  'scripts/notion-sync.mjs',
  'scripts/social-sync.mjs',
  '.notion-sync.json',
]) {
  assert.ok(!existsSync(file), `Retired sync must remain removed: ${file}`);
}
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
assert.ok(!pkg.scripts['sync:blog'] && !pkg.scripts['sync:social']);
assert.ok(!pkg.dependencies['@notionhq/client'] && !pkg.dependencies['notion-to-md']);
console.log(
  `Content checks passed: 7 core pages, ${posts.filter((post) => !post.draft).length} articles, ${drafts.length} excluded draft(s), ${projectEvidence.length} compact project cases, and retired sync tooling.`
);
