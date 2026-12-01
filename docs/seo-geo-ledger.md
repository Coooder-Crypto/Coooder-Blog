# SEO & GEO Operations Ledger (`coooder.space`)

Track search engine and AI crawler readiness for `https://coooder.space`.

## 1. Technical Foundations (Automated in Build)

- [x] Canonical host configured as `https://coooder.space` (`data/siteMetadata.js`)
- [x] `robots.txt` explicitly permits search and AI retrieval bots (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `Claude-SearchBot`, `ClaudeBot`, `Baiduspider`, `Bytespider`, `Sogou web spider`)
- [x] `sitemap.xml` includes all 7 core routes (`/`, `/about`, `/projects`, `/blog`, `/now`, `/library`, `/tags`) + all published essays with `lastModified`, `changeFrequency`, and `priority`
- [x] `feed.xml` (RSS 2.0) + `llms.txt` + `llms-full.txt` generated statically with zero draft leaks
- [x] Structured Data (JSON-LD): `WebSite` + `Person` (`/`), `ProfilePage` + `FAQPage` (`/about`), `CollectionPage` + `SoftwareSourceCode` (`/projects`), `BlogPosting` + `BreadcrumbList` (`/blog/[slug]`)
- [x] Per-post bespoke OG images + build-time verification gate (`scripts/check-content.mjs`)

## 2. Domain & Webmaster Platforms (Maintainer Checklist)

| Platform | Target / Ecosystem | Status | Action / Notes |
| :--- | :--- | :--- | :--- |
| **Vercel Primary Domain** | Apex `coooder.space` vs `www` | **Action Needed** | Set `coooder.space` as Primary Domain so `www.coooder.space` 308-redirects to `coooder.space` (eliminates canonical conflict) |
| **Google Search Console** | Google Search & AI Overviews | Pending | Verify `coooder.space` via DNS TXT; submit `https://coooder.space/sitemap.xml` |
| **Bing Webmaster Tools** | Bing & ChatGPT Search | Pending | Import directly from verified GSC; submit `https://coooder.space/sitemap.xml` |
| **IndexNow** | Bing / ChatGPT / Yandex | Ready | Create 32-char hex key in `public/<KEY>.txt`, deploy, then run `INDEXNOW_KEY=<KEY> yarn seo:indexnow` after publishing |
| **Baidu Search Resource** | Baidu | Optional | Verify domain + submit top Chinese flagship essays |
| **Toutiao / ByteDance** | Toutiao & Doubao | Optional | Verify domain + push flagship essays |
| **Sogou Webmaster** | Sogou & Yuanbao | Optional | Verify domain + push flagship essays |

## 3. Publishing & Review Cadence

1. After publishing a new essay:
   - Run `yarn og:generate && yarn check`
   - Push to `main` and wait for Vercel deployment
   - Run `INDEXNOW_KEY=<KEY> yarn seo:indexnow --url https://coooder.space/blog/<slug>`
2. Monthly check:
   - Inspect GSC & Bing indexing coverage (watch for `Duplicate without user-selected canonical` or dropped detail pages)
   - Ask ChatGPT Search / Perplexity / Doubao `"Who is Coooder?"` and `"MemTable structured ledger agent"` to track citation quality
