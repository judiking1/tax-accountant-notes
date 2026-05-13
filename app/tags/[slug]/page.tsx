import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostCard } from '@/components/post-card';
import { tagsBySlug } from '@/content/tags';
import { getPostsByTag, getUsedTagsSorted } from '@/lib/content';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return getUsedTagsSorted().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const def = tagsBySlug[decoded];
  return {
    title: `#${decoded}`,
    description: def?.description ?? `#${decoded} 태그가 붙은 글들.`,
    alternates: {
      canonical: `/tags/${encodeURIComponent(decoded)}`,
    },
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const posts = getPostsByTag(decoded);
  if (posts.length === 0) notFound();
  const def = tagsBySlug[decoded];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">#{decoded}</h1>
      {def?.description && (
        <p className="mt-1 text-neutral-600 dark:text-neutral-400">
          {def.description}
        </p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
