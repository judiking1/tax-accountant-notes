import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <h1 className="text-3xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        주소가 바뀌었거나, 아직 작성되지 않은 글일 수 있어요.
      </p>
      <p className="mt-6">
        <Link
          href="/"
          className="text-sm text-neutral-700 underline hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
        >
          홈으로
        </Link>
      </p>
    </div>
  );
}
