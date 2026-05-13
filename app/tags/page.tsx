import type { Metadata } from 'next';
import Link from 'next/link';

import { tagsBySlug } from '@/content/tags';
import { getUsedTagsSorted } from '@/lib/content';

export const metadata: Metadata = {
  title: '태그',
  description: '태그별로 모아본 글.',
};

export default function TagsPage() {
  const used = getUsedTagsSorted();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight">태그</h1>
      {used.length === 0 ? (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          아직 태그가 붙은 글이 없습니다.
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {used.map(({ slug, count }) => {
            const def = tagsBySlug[slug];
            return (
              <li key={slug}>
                <Link
                  href={`/tags/${encodeURIComponent(slug)}`}
                  className="inline-flex items-baseline gap-1 rounded-full border border-neutral-200 px-3 py-1 text-sm hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
                  title={def?.description}
                >
                  <span>#{slug}</span>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    {count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
