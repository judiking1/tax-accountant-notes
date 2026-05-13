export function Footer() {
  return (
    <footer className="mt-24 border-t border-neutral-200 py-8 text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
      <div className="mx-auto max-w-5xl px-4">
        <p>
          세무사 저장소 — 세무사 시험 공부 노트. 모든 글은 본인 학습용 정리이며,
          기출문제·교재 본문 인용 없이 작성됩니다.
        </p>
        <p className="mt-1">© {new Date().getFullYear()} 세무사 저장소.</p>
      </div>
    </footer>
  );
}
