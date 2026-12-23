import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export interface Term {
  name: string;
  slug: string;
}

export interface Heading {
  id: string;
  level: number;
  text: string;
}

export interface PostSummary {
  id: number;
  title: string;
  date: string;
  slug: string;
  categories: Term[];
  tags: Term[];
  thumbnail: string;
  thumbnailFallbackUrl: string;
  excerpt: string;
  readingTime: number;
}

export interface PostDetail extends PostSummary {
  dateTime?: string;
  originalLink?: string;
  charCount: number;
  headings: Heading[];
  contentHtml: string;
  faqs?: { question: string; answer: string }[];
}

const POSTS_JSON_DIR = path.join(process.cwd(), 'content', 'posts');
const POSTS_MD_DIR = path.join(process.cwd(), 'content', 'markdown');

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function addHeadingIdsAndExtract(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  let idx = 0;
  const updated = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (full, level, attrs, inner) => {
    const text = stripHtml(inner);
    if (!text) return full;
    idx += 1;
    const id = `section-${idx}`;
    headings.push({ id, level: Number(level), text });
    const cleanAttrs = String(attrs).replace(/\s+id=["'][^"']*["']/i, '');
    return `<h${level} id="${id}"${cleanAttrs}>${inner}</h${level}>`;
  });
  return { html: updated, headings };
}

function resolveThumbnail(localPath: string, _fallbackUrl: string): string {
  if (localPath) {
    const diskPath = path.join(process.cwd(), 'public', localPath.replace(/^\/+/, ''));
    if (fs.existsSync(diskPath)) {
      return localPath.startsWith('/') ? localPath : `/${localPath}`;
    }
  }
  // Do not reference legacy piwalla.com/wp-content/uploads/* URLs after domain cutover
  return '';
}

function loadJsonPosts(): PostDetail[] {
  if (!fs.existsSync(POSTS_JSON_DIR)) return [];
  const files = fs.readdirSync(POSTS_JSON_DIR).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(POSTS_JSON_DIR, file), 'utf8')) as PostDetail;
    return {
      ...raw,
      thumbnail: resolveThumbnail(raw.thumbnail, raw.thumbnailFallbackUrl),
    };
  });
}

function loadMarkdownPosts(): PostDetail[] {
  if (!fs.existsSync(POSTS_MD_DIR)) return [];
  const files = fs.readdirSync(POSTS_MD_DIR).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  return files.map((file, i) => {
    const source = fs.readFileSync(path.join(POSTS_MD_DIR, file), 'utf8');
    const { data, content } = matter(source);
    const rawHtml = marked.parse(content, { async: false }) as string;
    const { html, headings } = addHeadingIdsAndExtract(rawHtml);
    const plain = stripHtml(html);
    const slug = String(data.slug || file.replace(/\.(md|mdx)$/, ''));
    const excerpt =
      typeof data.excerpt === 'string' && data.excerpt.trim()
        ? data.excerpt.trim()
        : plain.length > 155
          ? `${plain.slice(0, 155).trim()}...`
          : plain;
    const categories: Term[] = Array.isArray(data.categories)
      ? data.categories.map((c: string | Term) =>
          typeof c === 'string' ? { name: c, slug: c.toLowerCase().replace(/\s+/g, '-') } : c
        )
      : [{ name: 'AI Tech', slug: 'ai-tech' }];
    const tags: Term[] = Array.isArray(data.tags)
      ? data.tags.map((t: string | Term) =>
          typeof t === 'string' ? { name: t, slug: t.toLowerCase().replace(/\s+/g, '-') } : t
        )
      : [];

    return {
      id: Number(data.id || 10000 + i),
      title: String(data.title || slug),
      date: String(data.date || '2026-12-13'),
      slug,
      categories,
      tags,
      thumbnail: resolveThumbnail(String(data.thumbnail || ''), ''),
      thumbnailFallbackUrl: '',
      excerpt,
      readingTime: Math.max(1, Math.ceil(plain.length / 500)),
      charCount: plain.length,
      headings,
      contentHtml: html,
    };
  });
}

let _cachedPosts: PostDetail[] | null = null;

export function getAllPostsDetail(): PostDetail[] {
  if (_cachedPosts && process.env.NODE_ENV === 'production') {
    return _cachedPosts;
  }
  const combined = [...loadJsonPosts(), ...loadMarkdownPosts()].sort((a, b) =>
    b.date.localeCompare(a.date) || b.id - a.id
  );
  _cachedPosts = combined;
  return combined;
}

export function getAllPosts(): PostSummary[] {
  return getAllPostsDetail().map(({ contentHtml: _c, headings: _h, charCount: _cc, ...summary }) => summary);
}

function normalizeSlug(s: string): string {
  try {
    return decodeURIComponent(s).normalize('NFC').replace(/\/+$/, '').toLowerCase();
  } catch {
    return s.normalize('NFC').replace(/\/+$/, '').toLowerCase();
  }
}

export function getPostBySlug(slug: string): PostDetail | undefined {
  const target = normalizeSlug(slug);
  return getAllPostsDetail().find((p) => normalizeSlug(p.slug) === target);
}

export function getAllCategories(): (Term & { count: number })[] {
  const map = new Map<string, Term & { count: number }>();
  for (const p of getAllPostsDetail()) {
    for (const c of p.categories) {
      const key = normalizeSlug(c.slug);
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, { name: c.name, slug: c.slug, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export function getPostsByCategory(categorySlug: string): PostSummary[] {
  const target = normalizeSlug(categorySlug);
  return getAllPosts().filter((p) => p.categories.some((c) => normalizeSlug(c.slug) === target));
}

export function getAllTags(): (Term & { count: number })[] {
  const map = new Map<string, Term & { count: number }>();
  for (const p of getAllPostsDetail()) {
    for (const t of p.tags) {
      const key = normalizeSlug(t.slug);
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, { name: t.name, slug: t.slug, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export function getPostsByTag(tagSlug: string): PostSummary[] {
  const target = normalizeSlug(tagSlug);
  return getAllPosts().filter((p) => p.tags.some((t) => normalizeSlug(t.slug) === target));
}

export function getRelatedPosts(current: PostDetail, limit = 3): PostSummary[] {
  const all = getAllPosts().filter((p) => p.id !== current.id);
  const currentCatSlugs = new Set(current.categories.map((c) => normalizeSlug(c.slug)));
  const currentTagSlugs = new Set(current.tags.map((t) => normalizeSlug(t.slug)));

  const scored = all.map((p) => {
    let score = 0;
    for (const c of p.categories) if (currentCatSlugs.has(normalizeSlug(c.slug))) score += 2;
    for (const t of p.tags) if (currentTagSlugs.has(normalizeSlug(t.slug))) score += 4;
    return { post: p, score };
  });

  scored.sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));
  return scored.slice(0, limit).map((s) => s.post);
}
