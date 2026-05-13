import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PostCard } from '@/components/post-card';
import { subjects, subjectsBySlug } from '@/content/subjects';
import { getPostsBySubject } from '@/lib/content';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return subjects.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const subject = subjectsBySlug[decodeURIComponent(slug)];
  if (!subject) return { title: '과목을 찾을 수 없음' };
  return {
    title: subject.name,
    description: subject.description,
    alternates: {
      canonical: `/subjects/${encodeURIComponent(subject.slug)}`,
    },
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const subject = subjectsBySlug[decodeURIComponent(slug)];
  if (!subject) notFound();

  const posts = getPostsBySubject(subject.slug);
  const postsByChapter = new Map<string, typeof posts>();
  const noChapter: typeof posts = [];
  for (const p of posts) {
    if (p.chapter) {
      const list = postsByChapter.get(p.chapter) ?? [];
      list.push(p);
      postsByChapter.set(p.chapter, list);
    } else {
      noChapter.push(p);
    }
  }

  return (
    <div className="space-y-10">
      <header>
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
          <span>{subject.examType}</span>
          {subject.weight && <span>· {subject.weight}</span>}
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{subject.name}</h1>
        <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">
          {subject.description}
        </p>
      </header>

      <section>
        <h2 className="mb-3 text-lg font-semibold">챕터</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {subject.chapters.map((c) => {
            const count = postsByChapter.get(c.slug)?.length ?? 0;
            return (
              <div
                key={c.slug}
                className="flex items-center justify-between rounded-md border border-neutral-200 px-3 py-2 text-sm dark:border-neutral-800"
              >
                <span>{c.name}</span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {count > 0 ? `${count}편` : '준비중'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">이 과목의 글</h2>
        {posts.length === 0 ? (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            아직 발행된 글이 없습니다.
          </p>
        ) : (
          <div className="space-y-6">
            {Array.from(postsByChapter.entries()).map(([chapterSlug, list]) => {
              const chapter = subject.chapters.find((c) => c.slug === chapterSlug);
              return (
                <div key={chapterSlug}>
                  <h3 className="mb-2 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {chapter?.name ?? chapterSlug}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {list.map((p) => (
                      <PostCard key={p.slug} post={p} />
                    ))}
                  </div>
                </div>
              );
            })}
            {noChapter.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  기타
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {noChapter.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <p className="text-sm">
        <Link
          href="/posts"
          className="text-neutral-600 hover:underline dark:text-neutral-400"
        >
          ← 전체 글
        </Link>
      </p>
    </div>
  );
}
