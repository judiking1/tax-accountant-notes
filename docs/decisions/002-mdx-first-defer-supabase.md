# ADR 002: MDX-first, Supabase 도입 보류

- **상태**: Accepted (ADR 001 일부 수정)
- **날짜**: 2026-05-13

## 컨텍스트

ADR 001에서 Next.js + Supabase + Drizzle + Vercel 스택을 결정했으나,
실제 스캐폴딩 단계에서 다음 사실을 재확인:

1. 글이 0편인 출발점에서 본질은 **글쓰기**고, 어드민 UI는 부수적.
2. Supabase 프로젝트 생성 + Google OAuth + DB 마이그레이션 + RLS 정책 — 1~2시간의 외부 콘솔 작업이 필요.
3. 사용자는 단독 작성자. "웹에서 바로 수정"의 페인은 글이 쌓여야 발생.
4. Git 커밋 권한 = 사실상 인증. 별도 OAuth 없이도 단독 작성 시나리오는 충분히 만족.

## 결정

**MDX-first 아키텍처로 전환**, Supabase·Drizzle 도입은 보류.

- 글: `content/posts/*.mdx` 파일 (파일명 = slug, frontmatter = 메타)
- 과목·챕터·태그: `content/subjects.ts`, `content/tags.ts` (TypeScript 단일 진실 소스)
- 렌더: `next-mdx-remote-client` + remark/rehype 플러그인
- 인증: 없음. 어드민 라우트 없음.
- 배포: Vercel + Git push.

### 기존 설계와의 매핑

| 기존 (ADR 001) | 현재 (ADR 002) |
|---|---|
| Supabase Postgres | 파일 시스템 (`content/posts/*.mdx`) |
| Drizzle ORM | `gray-matter` + 직접 색인 |
| Google OAuth + 화이트리스트 | 없음 (git push = 인증) |
| `post_revisions` 테이블 | Git history |
| `posts.body_mdx` 컬럼 | MDX 파일 |
| Supabase Storage | `public/` 디렉토리 |
| `/admin/*` 라우트 | 없음 |
| Postgres FTS | 보류 (필요 시 Pagefind 도입) |

### 보존된 것

- `lib/db/schema.ts` — 미래 마이그레이션 참조용 (tsconfig에서 빌드 제외)
- ADR 001 — 의사결정 흐름의 출발점으로 유효

## 결과

- 외부 콘솔 작업 없이 첫 배포 가능
- 글쓰기 → git push → Vercel 자동 빌드의 단일 흐름
- 월 비용: $0 (Vercel Hobby 무료)
- 검색은 단계적 도입 (현재: 클라이언트 없음, 글 100편 이상이면 Pagefind 검토)

## 회고 트리거

다음 중 하나 발생 시 Supabase로 마이그레이션 재검토:

- 글이 200편 이상으로 늘어남
- 모바일·외부 환경에서 글을 수정해야 하는 빈도가 잦아짐
- 댓글·구독 기능이 필요해짐
- 동시 편집자(공동 작성자)가 생김
- 검색이 정적 인덱스로 부족해짐

마이그레이션 경로(개요):

1. `lib/db/schema.ts` 활성화 (tsconfig exclude 제거 + drizzle 의존성 재설치)
2. Supabase 프로젝트 생성, `db:push`
3. `content/posts/*.mdx` → `gray-matter`로 파싱 → `posts`/`post_revisions` 테이블에 INSERT 스크립트
4. 라우트에서 `lib/content.ts` 호출을 DB 쿼리로 교체
5. `/admin/*` 라우트 + Supabase Auth 추가

## 관련 문서

- [ADR 001](./001-stack-choice.md) — 최초 스택 결정
- [docs/architecture.md](../architecture.md) — 현재 아키텍처
- [lib/db/schema.ts](../../lib/db/schema.ts) — 보존된 미래 스키마
