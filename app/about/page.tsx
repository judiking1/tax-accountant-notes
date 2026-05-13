import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '소개',
  description: '세무사 저장소 소개.',
};

export default function AboutPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1>소개</h1>
      <p>
        <strong>세무사 저장소</strong>는 세무사 시험 공부 내용을 정리하는 개인 노트입니다.
        혼자 쓰는 학습 일기지만, 같은 시험을 준비하는 분들에게도 도움이 되도록
        검색에 잘 잡히게 만들었습니다.
      </p>

      <h2>운영 방침</h2>
      <ul>
        <li>모든 글은 본인의 정리·해설입니다. 기출문제 원문이나 교재 본문을 인용하지 않습니다.</li>
        <li>각 글에는 <code>tax_year_basis</code>(예: <em>2026년 개정 기준</em>)를 표기합니다.</li>
        <li>세법은 매년 개정되므로, 글의 마지막 수정일을 함께 확인해주세요.</li>
        <li>오류·오타·개선 의견은 환영합니다.</li>
      </ul>

      <h2>참고하는 자료</h2>
      <ul>
        <li>큐넷(Q-Net) 세무사 자격상세정보·기출문제 다운로드</li>
        <li>국세법령정보시스템 (law.nts.go.kr)</li>
        <li>국가법령정보센터 (law.go.kr)</li>
        <li>한국채택국제회계기준(K-IFRS) 본문</li>
      </ul>

      <h2>저작권</h2>
      <p>
        본 사이트의 글은 본인 학습용으로 작성되었습니다. 인용 시 출처를 밝혀주시면 감사하겠습니다.
        시험 문제·교재 본문 등 타인의 저작물은 인용하지 않으며, 필요한 경우 출처(연도·문번·법령조문)만 표기합니다.
      </p>
    </article>
  );
}
