import Link from 'next/link';

import { PostCard } from '@/components/post-card';
import { subjects } from '@/content/subjects';
import { getPublishedPosts } from '@/lib/content';

export default function Home() {
  const posts = getPublishedPosts();
  const recent = posts.slice(0, 8);

  const grouped = subjects.map((s) => ({
    subject: s,
    count: posts.filter((p) => p.subject === s.slug).length,
  }));

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-3xl font-bold tracking-tight">세무사 저장소</h1>
        <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">
          세무사 시험 공부를 정리하는 개인 노트. 법인세·소득세·부가가치세 등
          시험 과목을 챕터·태그 단위로 모아둡니다. 글은 계속 채워가는 중이에요.
        </p>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">최근 글</h2>
          <Link
            href="/posts"
            className="text-sm text-neutral-600 hover:underline dark:text-neutral-400"
          >
            전체 보기 →
          </Link>
        </div>
        {recent.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {recent.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            아직 발행된 글이 없습니다. <code>content/posts/</code>에 MDX 파일을 추가하고
            frontmatter <code>status: published</code>로 두면 여기에 보입니다.
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">과목</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map(({ subject, count }) => (
            <Link
              key={subject.slug}
              href={`/subjects/${encodeURIComponent(subject.slug)}`}
              className="rounded-lg border border-neutral-200 p-4 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">{subject.name}</span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {count > 0 ? `${count}편` : '준비중'}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">
                {subject.description}
              </p>
              {subject.weight && (
                <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                  {subject.weight}
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
