/**
 * 세무사 시험 과목·챕터 정의 (single source of truth)
 *
 * 출처: 큐넷(Q-Net) 자격상세정보 + 세무사법 시행령 별표2 (제2차 시험 과목 출제범위).
 * 이 파일을 수정하면 nav, 과목별 페이지, 포스트 frontmatter 검증이 자동으로 따라옵니다.
 */

export type ExamType = '1차' | '2차' | '공통';

export interface Chapter {
  slug: string;
  name: string;
  description?: string;
}

export interface Subject {
  slug: string;
  name: string;
  examType: ExamType;
  // 1차 출제 비중(문제수) 또는 2차 배점 비중. 표시용.
  weight?: string;
  description: string;
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  // ────────────────────────────────────────────────────────────────────────
  // 1차: 재정학
  // ────────────────────────────────────────────────────────────────────────
  {
    slug: '재정학',
    name: '재정학',
    examType: '1차',
    weight: '1차 40문제',
    description:
      '미시경제학 기반의 공공경제학. 시장실패·공공재·외부효과·조세이론·정부지출 등.',
    chapters: [
      { slug: '후생경제학', name: '후생경제학·시장실패' },
      { slug: '공공재', name: '공공재 이론' },
      { slug: '외부효과', name: '외부효과와 코우즈 정리' },
      { slug: '정보비대칭', name: '정보비대칭·역선택·도덕적해이' },
      { slug: '조세이론', name: '조세의 기본이론' },
      { slug: '조세귀착', name: '조세귀착(부분균형·일반균형)' },
      { slug: '최적과세', name: '최적과세이론' },
      { slug: '소득세-경제', name: '소득세 (경제학적 분석)' },
      { slug: '소비세-경제', name: '소비세 (경제학적 분석)' },
      { slug: '법인세-경제', name: '법인세 (경제학적 분석)' },
      { slug: '재산세-경제', name: '재산세 (경제학적 분석)' },
      { slug: '정부지출', name: '정부지출과 사회보장' },
      { slug: '공채', name: '공채와 재정적자' },
      { slug: '지방재정', name: '지방재정' },
      { slug: '비용편익분석', name: '비용편익분석' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  // 1·2차 공통: 회계학 (재무회계 + 원가관리회계)
  // ────────────────────────────────────────────────────────────────────────
  {
    slug: '재무회계',
    name: '재무회계',
    examType: '공통',
    weight: '1차 24문제 / 2차 회계학1부',
    description:
      'K-IFRS 기준 재무제표 작성·표시. 자산/부채/자본 인식·측정·공시.',
    chapters: [
      { slug: '개념체계', name: '재무보고 개념체계' },
      { slug: '재무상태표', name: '재무상태표' },
      { slug: '포괄손익계산서', name: '포괄손익계산서' },
      { slug: '자본', name: '자본·자본거래' },
      { slug: '현금흐름표', name: '현금흐름표' },
      { slug: '수익', name: '수익(K-IFRS 1115)' },
      { slug: '재고자산', name: '재고자산' },
      { slug: '유형자산', name: '유형자산' },
      { slug: '무형자산', name: '무형자산' },
      { slug: '투자부동산', name: '투자부동산' },
      { slug: '금융자산', name: '금융자산·금융부채' },
      { slug: '충당부채', name: '충당부채·우발부채·우발자산' },
      { slug: '종업원급여', name: '종업원급여(퇴직급여 포함)' },
      { slug: '법인세회계', name: '법인세회계(이연법인세)' },
      { slug: '주당이익', name: '주당이익(EPS)' },
      { slug: '환율변동', name: '환율변동효과' },
      { slug: '리스', name: '리스(K-IFRS 1116)' },
      { slug: '연결재무제표', name: '연결재무제표' },
      { slug: '사업결합', name: '사업결합' },
      { slug: '관계기업', name: '관계기업·공동약정' },
      { slug: '회계변경', name: '회계변경·오류수정' },
    ],
  },
  {
    slug: '원가관리회계',
    name: '원가관리회계',
    examType: '공통',
    weight: '1차 16문제 / 2차 회계학1부',
    description: '제조원가 흐름과 의사결정·성과평가에 쓰이는 원가정보.',
    chapters: [
      { slug: '원가분류', name: '원가의 분류' },
      { slug: '원가흐름', name: '제조원가의 흐름' },
      { slug: '개별원가', name: '개별원가계산' },
      { slug: '종합원가', name: '종합원가계산' },
      { slug: '결합원가', name: '결합원가계산' },
      { slug: '표준원가', name: '표준원가계산·차이분석' },
      { slug: '변동원가', name: '변동원가계산 vs 전부원가계산' },
      { slug: 'ABC', name: '활동기준원가계산(ABC)' },
      { slug: 'CVP', name: 'CVP 분석' },
      { slug: '의사결정', name: '관련원가와 의사결정' },
      { slug: '책임회계', name: '책임회계·성과평가' },
      { slug: '예산', name: '종합예산' },
      { slug: '대체가격', name: '대체가격(이전가격)' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  // 1·2차 공통: 세법 (각 법령별 — 1차는 객관식, 2차는 회계학2부에서 응용계산 + 세법학에서 논술)
  // ────────────────────────────────────────────────────────────────────────
  {
    slug: '국세기본법',
    name: '국세기본법',
    examType: '공통',
    weight: '1차 4문제 / 2차 세법학1부',
    description: '세법 적용의 일반원칙·납세의무·불복절차 등 절차법.',
    chapters: [
      { slug: '총칙', name: '총칙·기본원칙' },
      { slug: '납세의무', name: '납세의무의 성립·확정·소멸' },
      { slug: '국세우선권', name: '국세와 일반채권의 관계' },
      { slug: '과세표준', name: '과세표준 신고·결정·경정' },
      { slug: '불복절차', name: '불복절차(이의신청·심판청구·행정소송)' },
      { slug: '납세자권리', name: '납세자 권리헌장·세무조사' },
      { slug: '가산세', name: '가산세' },
    ],
  },
  {
    slug: '국세징수법',
    name: '국세징수법',
    examType: '1차',
    weight: '1차 4문제',
    description: '확정된 국세를 강제로 징수하는 절차법.',
    chapters: [
      { slug: '징수절차', name: '징수절차 일반' },
      { slug: '납부고지', name: '납부고지·독촉' },
      { slug: '강제징수', name: '강제징수(압류·매각·청산)' },
      { slug: '징수유예', name: '납부유예·체납처분유예' },
      { slug: '체납자', name: '체납자 명단공개·출국금지' },
    ],
  },
  {
    slug: '소득세법',
    name: '소득세법',
    examType: '공통',
    weight: '1차 10문제 / 2차 회계학2부·세법학1부',
    description: '개인의 소득에 대한 직접세. 종합소득·퇴직소득·양도소득.',
    chapters: [
      { slug: '총설', name: '총설·납세의무자·과세기간' },
      { slug: '거주자', name: '거주자·비거주자 구분' },
      { slug: '이자배당', name: '이자소득·배당소득(금융소득종합과세)' },
      { slug: '사업소득', name: '사업소득' },
      { slug: '근로소득', name: '근로소득' },
      { slug: '연금소득', name: '연금소득' },
      { slug: '기타소득', name: '기타소득' },
      { slug: '종합소득금액', name: '종합소득금액 계산' },
      { slug: '소득공제', name: '소득공제·세액공제' },
      { slug: '세액계산', name: '세액 계산과 결정세액' },
      { slug: '퇴직소득', name: '퇴직소득세' },
      { slug: '양도소득', name: '양도소득세' },
      { slug: '원천징수', name: '원천징수' },
      { slug: '신고납부', name: '신고와 납부·가산세' },
    ],
  },
  {
    slug: '법인세법',
    name: '법인세법',
    examType: '공통',
    weight: '1차 10문제 / 2차 회계학2부·세법학1부',
    description:
      '법인의 소득에 대한 직접세. 익금·손금 세무조정이 핵심.',
    chapters: [
      { slug: '총설', name: '총설·납세의무자·사업연도' },
      { slug: '익금', name: '익금과 익금불산입' },
      { slug: '손금', name: '손금과 손금불산입' },
      { slug: '손익귀속', name: '손익의 귀속시기' },
      { slug: '자산평가', name: '자산·부채의 평가' },
      { slug: '감가상각', name: '감가상각비' },
      { slug: '충당금', name: '충당금·준비금' },
      { slug: '부당행위', name: '부당행위계산의 부인' },
      { slug: '자본거래', name: '자본거래로 인한 익금·손금' },
      { slug: '구조조정', name: '합병·분할·물적분할 등 구조조정' },
      { slug: '결손금', name: '이월결손금·결손금 소급공제' },
      { slug: '세액계산', name: '과세표준·세액 계산' },
      { slug: '신고납부', name: '신고·납부·중간예납·가산세' },
      { slug: '비영리법인', name: '비영리법인·외국법인' },
      { slug: '연결납세', name: '연결납세제도' },
    ],
  },
  {
    slug: '부가가치세법',
    name: '부가가치세법',
    examType: '공통',
    weight: '1차 8문제 / 2차 회계학2부·세법학2부',
    description:
      '재화·용역의 공급에 부과되는 간접세. 매출세액 − 매입세액 구조.',
    chapters: [
      { slug: '총설', name: '총설·과세대상·납세의무자' },
      { slug: '과세기간', name: '과세기간과 납세지' },
      { slug: '거래시기', name: '재화·용역의 공급시기' },
      { slug: '영세율면세', name: '영세율과 면세' },
      { slug: '과세표준', name: '과세표준' },
      { slug: '매입세액', name: '매입세액 공제·불공제' },
      { slug: '세금계산서', name: '세금계산서·영수증' },
      { slug: '신고납부', name: '신고·납부·환급' },
      { slug: '간이과세', name: '간이과세자' },
    ],
  },
  {
    slug: '상속세및증여세법',
    name: '상속세 및 증여세법',
    examType: '2차',
    weight: '2차 세법학1부',
    description: '무상이전(상속·증여)에 부과되는 직접세. 평가가 핵심.',
    chapters: [
      { slug: '상속세-총설', name: '상속세 총설·과세대상' },
      { slug: '상속재산', name: '상속재산의 가액' },
      { slug: '상속공제', name: '상속공제·세율' },
      { slug: '증여세-총설', name: '증여세 총설·과세대상' },
      { slug: '증여재산', name: '증여재산·증여추정·의제' },
      { slug: '증여공제', name: '증여재산공제·세율' },
      { slug: '평가', name: '재산의 평가(시가·보충적평가)' },
      { slug: '신고납부', name: '신고·납부·연부연납·물납' },
    ],
  },
  {
    slug: '국제조세조정에관한법률',
    name: '국제조세조정에 관한 법률',
    examType: '1차',
    weight: '1차 2문제',
    description: '국제거래에서의 이전가격·과소자본세제·조세조약.',
    chapters: [
      { slug: '이전가격', name: '이전가격세제(정상가격원칙)' },
      { slug: '과소자본', name: '과소자본세제·혼성불일치' },
      { slug: 'CFC', name: '특정외국법인 유보소득 합산과세(CFC)' },
      { slug: '조세조약', name: '조세조약·조약남용 방지' },
      { slug: '국외전출', name: '국외전출세' },
    ],
  },
  {
    slug: '조세범처벌법',
    name: '조세범처벌법',
    examType: '1차',
    weight: '1차 2문제',
    description: '조세 포탈·세금계산서 부정 등 조세범죄에 대한 처벌.',
    chapters: [
      { slug: '조세포탈', name: '조세포탈범의 구성요건' },
      { slug: '세금계산서범', name: '세금계산서 부정수수' },
      { slug: '면탈범', name: '체납·면탈범' },
      { slug: '양벌규정', name: '양벌규정·고발·즉결심판' },
    ],
  },
  {
    slug: '조세특례제한법',
    name: '조세특례제한법',
    examType: '2차',
    weight: '2차 세법학2부',
    description: '조세감면·중과의 특례. 중소기업·연구개발·창업 등.',
    chapters: [
      { slug: '총설', name: '총설·감면종합한도' },
      { slug: '중소기업', name: '중소기업 특례' },
      { slug: '연구개발', name: 'R&D·통합투자세액공제' },
      { slug: '창업', name: '창업중소기업 세액감면' },
      { slug: '농어업', name: '농어업·지역개발 특례' },
      { slug: '근로자', name: '근로자·서민 지원 특례' },
    ],
  },
  {
    slug: '개별소비세법',
    name: '개별소비세법',
    examType: '2차',
    weight: '2차 세법학2부',
    description: '특정 물품·장소에 부과되는 간접세.',
    chapters: [
      { slug: '과세대상', name: '과세대상·세율' },
      { slug: '과세표준', name: '과세표준·납세의무' },
      { slug: '면세조건부면세', name: '면세·조건부면세·미납세반출' },
      { slug: '신고납부', name: '신고·납부·환급' },
    ],
  },
  {
    slug: '지방세',
    name: '지방세 (취득세·재산세·등록면허세)',
    examType: '2차',
    weight: '2차 세법학2부',
    description: '지방세 중 시험 출제범위인 취득세·재산세·등록면허세.',
    chapters: [
      { slug: '취득세', name: '취득세' },
      { slug: '재산세', name: '재산세' },
      { slug: '등록면허세', name: '등록면허세' },
      { slug: '지방세기본법', name: '지방세기본법·지방세징수법' },
      { slug: '지방세특례', name: '지방세특례제한법' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  // 1차 선택과목 (3개 중 1개 선택)
  // ────────────────────────────────────────────────────────────────────────
  {
    slug: '상법',
    name: '상법 (회사편)',
    examType: '1차',
    weight: '1차 선택 40문제',
    description: '상법 중 회사편(주식회사 중심).',
    chapters: [
      { slug: '회사총칙', name: '회사 총칙' },
      { slug: '주식회사-설립', name: '주식회사 설립' },
      { slug: '주식', name: '주식·주주' },
      { slug: '기관', name: '기관(주주총회·이사회·감사)' },
      { slug: '자본금', name: '자본금·신주발행' },
      { slug: '회사채', name: '사채' },
      { slug: '계산', name: '회사의 계산(재무제표·배당)' },
      { slug: '구조조정', name: '합병·분할·조직변경' },
      { slug: '해산청산', name: '해산·청산' },
    ],
  },
  {
    slug: '민법',
    name: '민법 (총칙)',
    examType: '1차',
    weight: '1차 선택 40문제',
    description: '민법 총칙 — 권리주체·법률행위·기간·소멸시효.',
    chapters: [
      { slug: '권리주체', name: '자연인·법인' },
      { slug: '권리객체', name: '권리의 객체' },
      { slug: '법률행위', name: '법률행위' },
      { slug: '의사표시', name: '의사표시' },
      { slug: '대리', name: '대리' },
      { slug: '무효취소', name: '무효와 취소' },
      { slug: '조건기한', name: '조건과 기한' },
      { slug: '기간', name: '기간' },
      { slug: '소멸시효', name: '소멸시효' },
    ],
  },
  {
    slug: '행정소송법',
    name: '행정소송법',
    examType: '1차',
    weight: '1차 선택 40문제',
    description: '행정소송법(민사소송법 준용규정 포함). 세무사 1차 선택 추세.',
    chapters: [
      { slug: '총칙', name: '총칙' },
      { slug: '항고소송', name: '항고소송(취소소송 중심)' },
      { slug: '당사자소송', name: '당사자소송' },
      { slug: '민중소송', name: '민중소송·기관소송' },
      { slug: '소송요건', name: '소송요건(원고적격·소의이익)' },
      { slug: '심리판결', name: '심리·판결' },
      { slug: '집행정지', name: '집행정지·가구제' },
      { slug: '민소준용', name: '민사소송법 준용 규정' },
    ],
  },
];

export const subjectsBySlug = Object.fromEntries(
  subjects.map((s) => [s.slug, s])
) as Record<string, Subject>;

export function getChapter(
  subjectSlug: string,
  chapterSlug: string
): Chapter | undefined {
  return subjectsBySlug[subjectSlug]?.chapters.find(
    (c) => c.slug === chapterSlug
  );
}
