import { MDXRemote } from 'next-mdx-remote-client/rsc';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

export function PostContent({ source }: { source: string }) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      <MDXRemote
        source={source}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkMath],
            rehypePlugins: [
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                { behavior: 'wrap', properties: { className: ['anchor'] } },
              ],
              rehypeKatex,
            ],
          },
        }}
      />
    </div>
  );
}
