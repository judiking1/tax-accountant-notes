/**
 * 태그 사전.
 *
 * 두 종류:
 *   - studyType: 글의 학습 유형 (계산/암기/판례 등)
 *   - topic: 자주 등장하는 토픽 (익금산입, 양도소득, 감가상각 등)
 *
 * 포스트 frontmatter `tags: [...]`에 자유롭게 넣을 수 있고,
 * 여기 등록되지 않은 태그도 동작은 하지만 /tags/[slug]에서 설명이 빠집니다.
 */

export type TagKind = 'studyType' | 'topic' | 'meta';

export interface TagDef {
  slug: string;
  /** 화면에 표시될 이름 (해시 없이) */
  name: string;
  kind: TagKind;
  description?: string;
}

export const tags: TagDef[] = [
  // 학습 유형
  { slug: '암기', name: '암기', kind: 'studyType', description: '단순 암기 위주 항목' },
  { slug: '계산', name: '계산', kind: 'studyType', description: '계산문제 풀이' },
  { slug: '판례', name: '판례', kind: 'studyType', description: '주요 판례 정리' },
  { slug: '서식', name: '서식', kind: 'studyType', description: '신고서식·별지' },
  { slug: '함정', name: '함정', kind: 'studyType', description: '자주 틀리는 포인트' },
  { slug: '오답노트', name: '오답노트', kind: 'studyType' },
  { slug: '요약', name: '요약', kind: 'studyType' },
  { slug: '비교표', name: '비교표', kind: 'studyType', description: '개념 간 비교 정리' },

  // 메타
  { slug: '1차', name: '1차', kind: 'meta', description: '1차 시험 대비' },
  { slug: '2차', name: '2차', kind: 'meta', description: '2차 시험 대비' },
  { slug: '개정', name: '개정', kind: 'meta', description: '세법 개정 반영' },
  { slug: '기출분석', name: '기출분석', kind: 'meta', description: '기출 문제 분석 (원문 인용 X, 출제 경향 정리)' },

  // 법인세 토픽
  { slug: '익금산입', name: '익금산입', kind: 'topic' },
  { slug: '익금불산입', name: '익금불산입', kind: 'topic' },
  { slug: '손금산입', name: '손금산입', kind: 'topic' },
  { slug: '손금불산입', name: '손금불산입', kind: 'topic' },
  { slug: '감가상각', name: '감가상각', kind: 'topic' },
  { slug: '부당행위', name: '부당행위', kind: 'topic' },
  { slug: '이월결손금', name: '이월결손금', kind: 'topic' },
  { slug: '충당금', name: '충당금', kind: 'topic' },
  { slug: '준비금', name: '준비금', kind: 'topic' },
  { slug: '세무조정', name: '세무조정', kind: 'topic' },

  // 소득세 토픽
  { slug: '금융소득', name: '금융소득', kind: 'topic' },
  { slug: '근로소득', name: '근로소득', kind: 'topic' },
  { slug: '사업소득', name: '사업소득', kind: 'topic' },
  { slug: '양도소득', name: '양도소득', kind: 'topic' },
  { slug: '퇴직소득', name: '퇴직소득', kind: 'topic' },
  { slug: '연금소득', name: '연금소득', kind: 'topic' },
  { slug: '소득공제', name: '소득공제', kind: 'topic' },
  { slug: '세액공제', name: '세액공제', kind: 'topic' },
  { slug: '원천징수', name: '원천징수', kind: 'topic' },

  // 부가세 토픽
  { slug: '영세율', name: '영세율', kind: 'topic' },
  { slug: '면세', name: '면세', kind: 'topic' },
  { slug: '매입세액', name: '매입세액', kind: 'topic' },
  { slug: '세금계산서', name: '세금계산서', kind: 'topic' },
  { slug: '간이과세', name: '간이과세', kind: 'topic' },

  // 회계 토픽
  { slug: 'IFRS', name: 'IFRS', kind: 'topic' },
  { slug: '수익인식', name: '수익인식', kind: 'topic' },
  { slug: '리스회계', name: '리스회계', kind: 'topic' },
  { slug: '연결재무제표', name: '연결재무제표', kind: 'topic' },
  { slug: '이연법인세', name: '이연법인세', kind: 'topic' },
  { slug: '원가계산', name: '원가계산', kind: 'topic' },
  { slug: '표준원가', name: '표준원가', kind: 'topic' },
  { slug: 'CVP', name: 'CVP', kind: 'topic' },

  // 절차/기타
  { slug: '불복절차', name: '불복절차', kind: 'topic' },
  { slug: '가산세', name: '가산세', kind: 'topic' },
  { slug: '신고납부', name: '신고납부', kind: 'topic' },
  { slug: '평가', name: '평가', kind: 'topic' },
  { slug: '상속', name: '상속', kind: 'topic' },
  { slug: '증여', name: '증여', kind: 'topic' },
];

export const tagsBySlug = Object.fromEntries(tags.map((t) => [t.slug, t]));
