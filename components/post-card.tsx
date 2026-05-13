import Link from 'next/link';

import type { Post } from '@/lib/content';
import { subjectsBySlug } from '@/content/subjects';

export function PostCard({ post }: { post: Post }) {
  const subject = subjectsBySlug[post.subject];
  return (
    <article className="rounded-lg border border-neutral-200 p-4 transition hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
        {subject && (
          <Link
            href={`/subjects/${encodeURIComponent(subject.slug)}`}
            className="rounded-full bg-neutral-100 px-2 py-0.5 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800"
          >
            {subject.name}
          </Link>
        )}
        {post.examType && <span>{post.examType}</span>}
        {post.taxYearBasis && <span>· {post.taxYearBasis}</span>}
        {post.status === 'draft' && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
            draft
          </span>
        )}
      </div>
      <h2 className="text-lg font-semibold leading-snug">
        <Link
          href={`/posts/${encodeURIComponent(post.slug)}`}
          className="hover:underline"
        >
          {post.title}
        </Link>
      </h2>
      {post.excerpt && (
        <p className="mt-1 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">
          {post.excerpt}
        </p>
      )}
      {post.tags && post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          {post.tags.slice(0, 6).map((t) => (
            <Link
              key={t}
              href={`/tags/${encodeURIComponent(t)}`}
              className="hover:text-neutral-900 dark:hover:text-neutral-200"
            >
              #{t}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
