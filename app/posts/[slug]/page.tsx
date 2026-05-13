import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PostContent } from '@/components/post-content';
import { getChapter, subjectsBySlug } from '@/content/subjects';
import { getAllPosts, getPostBySlug } from '@/lib/content';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(decodeURIComponent(slug));
  if (!post) return { title: '글을 찾을 수 없음' };

  return {
    title: post.title,
    description: post.excerpt ?? `${post.title} — ${subjectsBySlug[post.subject]?.name ?? ''}`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
    },
    alternates: {
      canonical: `/posts/${encodeURIComponent(post.slug)}`,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(decodeURIComponent(slug));
  if (!post) notFound();

  const subject = subjectsBySlug[post.subject];
  const chapter = post.chapter ? getChapter(post.subject, post.chapter) : undefined;

  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
          {subject && (
            <Link
              href={`/subjects/${encodeURIComponent(subject.slug)}`}
              className="rounded-full bg-neutral-100 px-2 py-0.5 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800"
            >
              {subject.name}
            </Link>
          )}
          {chapter && <span>· {chapter.name}</span>}
          {post.examType && <span>· {post.examType}</span>}
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
            {post.excerpt}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
          {post.taxYearBasis && <span>📅 {post.taxYearBasis}</span>}
          {post.updatedAt && <span>마지막 수정: {post.updatedAt}</span>}
          {post.status === 'draft' && (
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
              draft
            </span>
          )}
        </div>
      </header>

      <PostContent source={post.body} />

      {post.tags && post.tags.length > 0 && (
        <footer className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
          <div className="flex flex-wrap gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            {post.tags.map((t) => (
              <Link
                key={t}
                href={`/tags/${encodeURIComponent(t)}`}
                className="hover:text-neutral-900 dark:hover:text-neutral-200"
              >
                #{t}
              </Link>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}
