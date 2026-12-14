import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = 'data/blog';
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith('.mdx')) continue;
  const slug = file.slice(0, -4).split(path.sep).join('/');
  const { data, content } = matter(readFileSync(path.join(root, file), 'utf8'));
  const prefix = '/static/images/blog/' + slug + '/';
  if (data.draft === true) {
    if (existsSync('public' + prefix)) {
      throw new Error(`${slug} is a draft. Move its images out of public${prefix} before building.`);
    }
    continue;
  }
  const images = [data.images ?? []].flat();
  for (const match of content.matchAll(/!\[[^\]]*\]\((\/static\/images\/blog\/[^)\s]+)/g)) images.push(match[1]);
  for (const url of images) {
    if (typeof url === 'string' && url.startsWith(prefix) && !existsSync('public' + url.split(/[?#]/)[0])) {
      throw new Error(`${file}: missing image ${url}. Publish reviewed assets before building.`);
    }
  }
}
