/**
 * 빌드 타임에 content/posts/*.mdx 를 읽어 색인을 만든다.
 *
 * 한 번 읽고 캐시 — 이후 모든 라우트가 같은 객체를 공유.
 * 파일명이 곧 slug (예: 법인세-익금산입.mdx → slug "법인세-익금산입").
 */

import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

import { subjectsBySlug } from '@/content/subjects';

export interface PostFrontmatter {
  title: string;
  subject: string; // subjects.ts 의 slug
  chapter?: string; // 해당 subject의 chapter slug
  examType?: '1차' | '2차' | '공통';
  taxYearBasis?: string; // '2026년 개정 기준'
  difficulty?: number; // 1-5
  frequency?: number; // 1-5 (출제 빈도)
  tags?: string[];
  status?: 'draft' | 'published' | 'archived';
  excerpt?: string;
  publishedAt?: string; // YYYY-MM-DD
  updatedAt?: string;
}

export interface Post extends PostFrontmatter {
  slug: string;
  body: string;
}

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

/**
 * gray-matter 는 frontmatter 의 YYYY-MM-DD 를 Date 로 파싱해버린다.
 * 정렬·표시는 문자열이 안전하므로 ISO 날짜 문자열로 정규화한다.
 */
function normalizeDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

let cache: Post[] | null = null;

function readAllPostsFromDisk(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));

  const posts: Post[] = [];
  for (const file of files) {
    const filePath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(raw);
    const slug = file.replace(/\.mdx?$/, '');

    if (!data.title || !data.subject) {
      console.warn(`[content] ${file}: missing required frontmatter (title, subject) — skipped`);
      continue;
    }

    if (!subjectsBySlug[data.subject]) {
      console.warn(`[content] ${file}: unknown subject "${data.subject}" — included but won't appear under that subject`);
    }

    posts.push({
      slug,
      body: content,
      title: data.title,
      subject: data.subject,
      chapter: data.chapter,
      examType: data.examType,
      taxYearBasis: data.taxYearBasis,
      difficulty: data.difficulty,
      frequency: data.frequency,
      tags: data.tags ?? [],
      status: data.status ?? 'draft',
      excerpt: data.excerpt,
      publishedAt: normalizeDate(data.publishedAt),
      updatedAt: normalizeDate(data.updatedAt),
    });
  }
  return posts;
}

export function getAllPosts(): Post[] {
  if (cache) return cache;
  cache = readAllPostsFromDisk();
  return cache;
}

/** 공개(published) 글만. 최신 순. */
export function getPublishedPosts(): Post[] {
  return getAllPosts()
    .filter((p) => p.status !== 'archived')
    .filter((p) => process.env.NODE_ENV !== 'production' || p.status === 'published')
    .sort((a, b) => {
      const ad = a.publishedAt ?? a.updatedAt ?? '';
      const bd = b.publishedAt ?? b.updatedAt ?? '';
      return bd.localeCompare(ad);
    });
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsBySubject(subjectSlug: string): Post[] {
  return getPublishedPosts().filter((p) => p.subject === subjectSlug);
}

export function getPostsByTag(tagSlug: string): Post[] {
  return getPublishedPosts().filter((p) => (p.tags ?? []).includes(tagSlug));
}

/** 사용된 태그 slug 집합 (빈도순으로 정렬). */
export function getUsedTagsSorted(): { slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getPublishedPosts()) {
    for (const t of p.tags ?? []) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => b.count - a.count);
}
