import Link from 'next/link';

import { subjects } from '@/content/subjects';

const primarySubjects = [
  '법인세법',
  '소득세법',
  '부가가치세법',
  '재무회계',
  '원가관리회계',
  '국세기본법',
];

export function Nav() {
  const primary = primarySubjects
    .map((slug) => subjects.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
        <Link href="/" className="text-base font-semibold tracking-tight">
          세무사 저장소
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
          {primary.map((s) => (
            <Link
              key={s.slug}
              href={`/subjects/${encodeURIComponent(s.slug)}`}
              className="hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              {s.name}
            </Link>
          ))}
          <Link href="/posts" className="hover:text-neutral-900 dark:hover:text-neutral-100">
            전체글
          </Link>
          <Link href="/tags" className="hover:text-neutral-900 dark:hover:text-neutral-100">
            태그
          </Link>
          <Link href="/about" className="hover:text-neutral-900 dark:hover:text-neutral-100">
            소개
          </Link>
        </nav>
      </div>
    </header>
  );
}
