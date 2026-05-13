import type { Metadata } from 'next';

import { PostCard } from '@/components/post-card';
import { getPublishedPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: '전체 글',
  description: '세무사 시험 공부 노트 전체 목록.',
};

export default function PostsPage() {
  const posts = getPublishedPosts();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight">전체 글</h1>
      {posts.length === 0 ? (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          아직 발행된 글이 없습니다.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
