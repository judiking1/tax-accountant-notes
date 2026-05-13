# Architecture

세무사 저장소의 전체 시스템 구조와 데이터 흐름을 설명합니다.

> **2026-05-13 갱신**: MDX-first 아키텍처로 전환되었습니다. 초기 Supabase 기반 설계는 [ADR 001](./decisions/001-stack-choice.md), 현재 결정은 [ADR 002](./decisions/002-mdx-first-defer-supabase.md) 참조.

## 전체 그림

```
┌────────────────────────────────────────────────────────────────┐
│                         사용자                                  │
│  ┌──────────────┐                       ┌──────────────┐       │
│  │  Owner       │                       │  Visitor     │       │
│  │  (글 작성)    │                       │  (읽기만)    │       │
│  └──────┬───────┘                       └──────┬───────┘       │
│         │ git push                             │ HTTP          │
└─────────┼─────────────────────────────────────┼────────────────┘
          │                                     │
          ▼                                     ▼
┌─────────────────────┐              ┌────────────────────────────┐
│   GitHub Repository │   build      │  Next.js (Vercel)          │
│   ┌───────────────┐ │   trigger    │  ┌──────────────────────┐  │
│   │ content/      │ ├─────────────▶│  │  Static Pages (SSG)  │  │
│   │   posts/*.mdx │ │              │  │  - / · /posts/[slug] │  │
│   │   subjects.ts │ │              │  │  - /subjects/[slug]  │  │
│   │   tags.ts     │ │              │  │  - /tags/[slug]      │  │
│   └───────────────┘ │              │  └──────────────────────┘  │
└─────────────────────┘              └────────────────────────────┘
```

## 데이터 모델

**파일 시스템이 곧 데이터베이스**.

### `content/posts/*.mdx`

- 파일명 = URL slug (한글 OK)
- frontmatter = 메타데이터 (title, subject, chapter, tags, status, taxYearBasis, ...)
- 본문 = MDX (GFM 표, KaTeX 수식, 코드 블록 지원)

### `content/subjects.ts`

- 시험 과목 + 챕터 트리의 single source of truth
- 큐넷(Q-Net) 자격상세정보 + 세무사법 시행령 별표2 기준
- 17개 과목, ~140개 챕터

### `content/tags.ts`

- 태그 사전 (학습 유형 / 메타 / 토픽)
- 등록 안 된 태그도 사용 가능 (단 설명이 안 보임)

### `lib/content.ts`

- 빌드 타임에 `content/posts/*.mdx`를 모두 읽어 메모리에 색인
- `getPublishedPosts()`, `getPostBySlug(slug)`, `getPostsBySubject(slug)`, `getPostsByTag(slug)` 등 헬퍼 제공
- 한 번 색인 후 모든 라우트가 같은 객체 공유

## 라우팅

```
/                                 # 홈 (최근 글 + 과목 카드)
/posts                            # 전체 글 목록
/posts/[slug]                     # 글 상세
/subjects/[slug]                  # 과목별 페이지 (챕터 + 글 목록)
/tags                             # 사용된 태그 목록
/tags/[slug]                      # 태그별 글
/about                            # 사이트 소개
/sitemap.xml                      # 자동 생성
/robots.txt                       # 자동 생성
```

모두 SSG (Static Site Generation). 동적 라우트는 `generateStaticParams`로 빌드 타임에 사전 생성.

## 렌더링 전략

- **전부 SSG**. 데이터가 빌드 타임에 파일에서 읽히므로 ISR도 불필요.
- MDX는 Server Component에서 `next-mdx-remote-client/rsc`로 렌더.
- 클라이언트 JS는 거의 0 (인터랙션 없음).

## SEO

- `app/layout.tsx`의 `metadata`에 사이트 기본 메타
- 각 글 페이지의 `generateMetadata`로 글별 title·description·OG·canonical 자동
- `app/sitemap.ts`가 모든 공개 글·과목·태그 URL을 포함
- `app/robots.ts`가 sitemap 위치 안내
- Korean 첫 단어 페이지 metadata로 한글 SEO 최적

## 검색 (단계적 도입)

- **현재**: 미구현
- **글 50~100편**: 검토 시작
- **글 100+편**: [Pagefind](https://pagefind.app) — 정적 사이트용 인덱스, 빌드 후 자동 색인 생성, 클라이언트에서 검색

## 인증

**없음**. 단일 작성자 모델에서 git push 권한이 곧 발행 권한.

확장 시: ADR 002의 마이그레이션 트리거 발생 시 Supabase Auth + 화이트리스트 + `/admin/*` 도입.

## 배포

- **Vercel** (Hobby 무료 티어)
- **Region**: `icn1` (Seoul)
- **GitHub 연동**: main 브랜치 push → 자동 빌드 → 배포
- **빌드 시간**: 약 1~2분 (글 50편 기준)

## 비용

월 비용 예상: **$0**

- Vercel Hobby: 무료 (대역폭 100GB/월 한도)
- 도메인: 사용 시 연 ~$10 (선택)

## 미래 확장

ADR 002의 회고 트리거 발생 시 DB 도입 마이그레이션 경로:

1. `lib/db/schema.ts`는 보존되어 있음 — 그대로 살림
2. drizzle 의존성 재설치
3. Supabase 프로젝트 생성, `db:push`
4. 마이그레이션 스크립트: `content/posts/*.mdx` → gray-matter 파싱 → `posts` 테이블 INSERT
5. `lib/content.ts`의 헬퍼들을 DB 쿼리로 교체 (인터페이스 보존)
6. `/admin/*` 라우트 + Supabase Auth 추가

코드 인터페이스를 보존하면 라우트는 거의 안 건드려도 됨.
